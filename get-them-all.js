export const getArchitects = () => {
    const architects = Array.from(document.querySelectorAll('a.architect'));
    const allPeople = Array.from(document.querySelectorAll('a'));

    const nonArchitects = allPeople.filter(person => !person.classList.contains('architect'));

    return [architects, nonArchitects];
};

export const getClassical = () => {
    const classicalArchitects = Array.from(document.querySelectorAll('a.architect.classical'));
    const nonClassicalArchitects = Array.from(document.querySelectorAll('a.architect:not(.classical)'));

    return [classicalArchitects, nonClassicalArchitects];
};

export const getActive = () => {
    const activeClassicalArchitects = Array.from(document.querySelectorAll('a.architect.classical.active'));
    const nonActiveClassicalArchitects = Array.from(document.querySelectorAll('a.architect.classical:not(.active)'));

    return [activeClassicalArchitects, nonActiveClassicalArchitects];
};

export const getBonannoPisano = () => {
    const bonannoPisanoArchitect = document.getElementById('BonannoPisano');
    const remainingActiveClassicalArchitects = Array.from(document.querySelectorAll('a.architect.classical.active:not(#BonannoPisano)'));

    return [bonannoPisanoArchitect, remainingActiveClassicalArchitects];
};
