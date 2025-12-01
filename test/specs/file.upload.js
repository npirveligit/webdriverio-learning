import { $ } from '@wdio/globals';
import * as path from 'path';

const fileName = 'test.txt';
const fullPathToFile = path.resolve(`./uploads/${fileName}`);

describe('File Upload test', () => {
    it('file should be uploaded from the default uploads directory', async () => {
        await $('[href="/upload"]').click()

        //upload file wih fullPathToFile path
        const fileInput = await $('#file-upload')
        await $('[id="file-submit"]').click()

        await $('#file-submit').click()

        let uploadedFiles = await $('[id="uploaded-files"]').getText()
        expect(uploadedFiles).toEqual(fileName)
        //expect that fileName on Upload page is correct
    })
})