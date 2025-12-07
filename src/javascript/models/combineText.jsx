import { isListItemCharacter } from '../stringFunctions.jsx'

export default function combineText(textItems) {
    var text = '';
    var lastItem;
    textItems.forEach(textItem => {
        var textToAdd = textItem.text;
        if (lastItem) {
            const needsSpace = !text.endsWith(' ') && !textToAdd.startsWith(' ');
            if (needsSpace) {
                const xDistance = textItem.x - lastItem.x - lastItem.width;
                if (xDistance > 5 || isListItemCharacter(lastItem.text)) {
                    text += ' ';
                }
            }
        }
        text += textToAdd;
        lastItem = textItem;
    });
    return text;
}
