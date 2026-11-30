import {
    doc,
    collection,
    getCountFromServer,
    getDocs,
    getDoc,
    query,
    orderBy,
    startAfter,
    limit,
} from "firebase/firestore";
import { db } from "./firebase";

export const getAnimals = async (lastDoc) => {
    try {
        let q;
        if (lastDoc) {
            q = query(
                collection(db, "animals"),
                orderBy("id"),
                startAfter(lastDoc),
                limit(10)
            );
        } else {
            q = query(collection(db, "animals"), orderBy("id"), limit(10));
        }

        const snapshot = await getDocs(q);
        if (snapshot.empty) return { animals: [], lastDoc: null };

        const animals = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            imageUrl: doc.data().ImgUrl,
        }));

        return { animals, lastDoc: snapshot.docs[snapshot.docs.length - 1] };
    } catch (error) {
        console.error("Error getting documents:", error);
        return { animals: [], lastDoc: null };
    }
};

export const getAnimalById = async (ID) => {
    try {
        const animalRef = doc(db, "animals", String(ID));
        const animalSnap = await getDoc(animalRef);

        if (!animalSnap.exists()) {
            console.error(`Animal with ID ${ID} not found.`);
            return null;
        }

        const animalData = animalSnap.data();
        return {
            ...animalData,
            imageUrl: animalData.ImgUrl,
        };
    } catch (error) {
        console.error("Error getting animal document:", error);
        return null;
    }
};

// ---------------------------------------------------------------------------
// Search. The whole collection (a few hundred small docs) is loaded once per
// session and cached in a module-level promise; every search after that is a
// local filter. A failed load clears the cache so the next call retries.

let animalsPromise = null;
let animalsLoaded = false;

// Lower-case and strip accents, so "galapagos" matches "Galápagos".
const fold = (value) => {
    if (value === null || value === undefined) return "";
    const str = Array.isArray(value) ? value.join(" ") : String(value);
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
};

// Loads and indexes every animal once. Rejects if the load fails.
export const loadAnimals = () => {
    if (!animalsPromise) {
        animalsPromise = getDocs(collection(db, "animals"))
            .then((snapshot) => {
                const index = snapshot.docs.map((d) => {
                    const animal = { ...d.data(), id: d.id };
                    return {
                        animal,
                        name: fold(animal.Animal),
                        other: [fold(animal.Family), fold(animal.Habitat)],
                    };
                });
                animalsLoaded = true;
                return index;
            })
            .catch((error) => {
                animalsPromise = null;
                throw error;
            });
    }
    return animalsPromise;
};

// True once the collection is in memory, so callers can skip a loading state.
export const isAnimalsLoaded = () => animalsLoaded;

// Matches Animal, then Family and Habitat, case- and accent-insensitive.
// Order: name starts with the query, name contains it, another field contains it;
// alphabetical within each group. Resolves to [] on an empty query or a failed load.
export const searchAnimals = async (queryText) => {
    const needle = fold(queryText).trim();
    if (!needle) return [];

    try {
        const index = await loadAnimals();
        const ranked = [];
        for (const entry of index) {
            let rank;
            if (entry.name.startsWith(needle)) rank = 0;
            else if (entry.name.includes(needle)) rank = 1;
            else if (entry.other.some((field) => field.includes(needle))) rank = 2;
            else continue;
            ranked.push({ rank, entry });
        }
        ranked.sort(
            (a, b) => a.rank - b.rank || a.entry.name.localeCompare(b.entry.name)
        );
        return ranked.map(({ entry }) => entry.animal);
    } catch (error) {
        console.error("Error fetching animals:", error);
        return [];
    }
};

// ---------------------------------------------------------------------------
// Catalogue size. One count per session: the loaded collection if search or
// Discover already has it, otherwise a server-side count (one small request),
// falling back to loading the collection. A failed count clears the cache.

let countPromise = null;

export const getAnimalCount = () => {
    if (!countPromise) {
        countPromise = (
            animalsLoaded
                ? loadAnimals().then((index) => index.length)
                : getCountFromServer(collection(db, "animals"))
                      .then((snapshot) => snapshot.data().count)
                      .catch(() => loadAnimals().then((index) => index.length))
        ).catch((error) => {
            countPromise = null;
            throw error;
        });
    }
    return countPromise;
};
