import { expect } from "chai";

// function to generate random string
function generateRandomString(length = 8) {
    const character = 'ABCDEFGHIJKLMNOPQRSTVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += character.charAt(Math.floor(Math.random() * character.length));
    }
    return result;
}

// nama test suite
describe('Appium Demo Testing', () => {

    afterEach(async () => {
        // terminate the app (if running)
        await browser.execute('mobile: terminateApp', { appId: 'io.appium.android.apis' });

        // short delay to ensure app is closed
        await browser.pause(1000);

        // start the app again
        await browser.execute('mobile: activateApp', { appId: 'io.appium.android.apis' });
    })

    // click
    it('Test case 1 - klik elemen', async () => {
        // menu : homepage
        const elemenKlik = await $(`//android.widget.TextView[@content-desc="Accessibility"]`);
        await elemenKlik.click();
    });

    it('Test case 2 - input ke elemen', async () => {
        // menu : App > Alert Dialogs > Text Entry dialog

        // Klik menu App
        const appMenu = await $(`//android.widget.TextView[@content-desc="App"]`);
        await appMenu.click();

        // klik menu Alert Dialogs
        const alertDialogsMenu = await $(`//android.widget.TextView[@content-desc="Alert Dialogs"]`);
        await alertDialogsMenu.click();

        // Klik Text Entry Dialog
        const textEntryDialog = await $(`//android.widget.Button[@content-desc="Text Entry dialog"]`);
        await textEntryDialog.click();

        // input nameField & passwordField
        const nameField = await $(`//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]`);
        const passwordField = await $(`//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]`);
        const kilOkPassword = await $(`//android.widget.Button[@resource-id="android:id/button1"]`);

        // input usernameField & passwordField menggunakan .setValue
        // const passwordRandom = generateRandomString(8);
        await nameField.setValue('admin_fikri');
        await passwordField.setValue('admin123');

        // ss terlebih dahulu hanya untuk memastikan, username & password terisi sesuai .setValue atau tidak
        // tidak wajib, namun hanya untuk membantu meyakinkan saja
        await browser.saveScreenshot('./screenshot/input_textEntryDialog.png');
        
        // klik OK
        await kilOkPassword.click();
    });
});
