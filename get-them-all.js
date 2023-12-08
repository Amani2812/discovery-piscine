export const getArchitects = () => {
    const architects = Array.from(document.querySelectorAll('a'));
    return [architects, nonArchitects];
};

export const getClassical = () => {
    const classicalArchitects = Array.from(document.querySelectorAll('.classical'));
    return [classicalArchitects, nonClassicalArchitects];
};

export const getActive = () => {
    const activeClassicalArchitects = Array.from(document.querySelectorAll('.classical.active'));
    return [activeClassicalArchitects, nonActiveClassicalArchitects];
};

export const getBonannoPisano = () => {
    const bonannoPisanoArchitect = document.getElementById('BonannoPisano');
    const remainingActiveClassicalArchitects = Array.from(document.querySelectorAll('.classical.active'));
    return [bonannoPisanoArchitect, remainingActiveClassicalArchitects];
};
