export default function CodeValidator(code:string) {
    const codeRegex = /^\d+$/; // Vérifie si la chaîne ne contient que des chiffres
    const valid = codeRegex.test(code);
    return valid ;
}