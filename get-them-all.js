export const getArchitects = () => {
    const architects = Array.from(document.querySelectorAll('a.architect'));
    const allPeople = Array.from(document.querySelectorAll('a'));
    const nonArchitects = allPeople.filter(person => !person.classList.contains('architect'));

    return [architects, nonArchitects];
};
