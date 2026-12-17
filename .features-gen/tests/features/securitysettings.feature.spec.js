// Generated from: tests\features\securitysettings.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Security Settings', () => {

  test.beforeEach('Background', async ({ Given, And, page, securitySettingsPage, signInPage }, testInfo) => { if (testInfo.error) return;
    await Given('the user is logged in', null, { signInPage }); 
    await And('the user opens security settings from My Services', null, { page, securitySettingsPage }); 
  });
  
  test('Security settings screen shows the current username and the rules', async ({ Then, And, securitySettingsPage }) => { 
    await Then('the current username is displayed', null, { securitySettingsPage }); 
    await And('the username, password and passcode rules are displayed', null, { securitySettingsPage }); 
    await And('the new username, password and passcode fields are empty', null, { securitySettingsPage }); 
  });

  test('Password and passcode fields are masked', async ({ Then, securitySettingsPage }) => { 
    await Then('the new password and passcode fields are masked', null, { securitySettingsPage }); 
  });

  test('Cancel returns to My Services without changes', async ({ When, Then, And, page, securitySettingsPage }) => { 
    await When('the user enters "NewUser1234" as the new username', null, { securitySettingsPage }); 
    await And('the user cancels security settings', null, { securitySettingsPage }); 
    await Then('the "My services" page heading is displayed', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\securitysettings.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":14,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"And the user opens security settings from My Services","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then the current username is displayed","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And the username, password and passcode rules are displayed","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"And the new username, password and passcode fields are empty","stepMatchArguments":[]}]},
  {"pwTestLine":17,"pickleLine":19,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"And the user opens security settings from My Services","isBg":true,"stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then the new password and passcode fields are masked","stepMatchArguments":[]}]},
  {"pwTestLine":21,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"And the user opens security settings from My Services","isBg":true,"stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When the user enters \"NewUser1234\" as the new username","stepMatchArguments":[{"group":{"start":16,"value":"\"NewUser1234\"","children":[{"start":17,"value":"NewUser1234","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"And the user cancels security settings","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then the \"My services\" page heading is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"My services\"","children":[{"start":5,"value":"My services","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end