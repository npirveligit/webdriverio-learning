import { expect, $ } from '@wdio/globals';
import * as path from 'path';
import * as fs from 'fs';

const fileName = "test.txt"
global.downloadDir = path.join(process.cwd(), 'downloads');

describe('File Download test', () => {
    before('create downloads folder', async () => {
        fs.mkdirSync(global.downloadDir)
    })

    it('file should be downloaded to the default downloads directory', async () => {
        await $('[href="/download"]').click()

        let fileLink = await $(`[href="download/${fileName}"]`)
        await expect(fileLink).toExist()

        await fileLink.click()
        let downloadedFilePath = path.join(global.downloadDir, fileName)

        await browser.waitUntil(() => {
            return fs.existsSync(downloadedFilePath);
        });
        //wait until the file is fully downloaded along a specific downloadedFilePath

        await expect(fs.existsSync(downloadedFilePath)).toBeTruthy()
        //assert that file downloaded
        })

    after('delete downloads folder', async () => {
        // Cleanup: Delete the folder and files so we leave no trash
        fs.rmSync(global.downloadDir, { recursive: true })
    })
    //after execution delete downloadDir folder with all content 
})
