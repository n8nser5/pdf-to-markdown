import combineText from '../../src/javascript/models/combineText.jsx'
import { expect } from 'chai'

describe('combineText', () => {
    it('should not add a space after a list item character if the next item already has one', () => {
        const textItems = [
            {
                "x": 60,
                "y": 559.34,
                "width": 4.218,
                "height": 9,
                "text": "-",
                "font": "g_d0_f2"
            },
            {
                "x": 64.218,
                "y": 559.34,
                "width": 25.011000000000003,
                "height": 9,
                "text": " Hello",
                "font": "g_d0_f2"
            },
        ]
        expect(combineText(textItems)).to.equal('- Hello');
    })
})
