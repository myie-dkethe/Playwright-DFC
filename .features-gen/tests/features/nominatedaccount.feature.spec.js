// Generated from: tests\features\nominatedaccount.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Nominated Account', () => {

  test.beforeEach('Background', async ({ Given, signInPage }, testInfo) => { if (testInfo.error) return;
    await Given('the user is logged in', null, { signInPage }); 
  });
  
  test('Nominated account details for a withdrawal account', async ({ When, Then, And, nominatedAccountPage }) => { 
    await When('the user opens nominated accounts from Move Money', null, { nominatedAccountPage }); 
    await And('the user selects the first withdrawal account', null, { nominatedAccountPage }); 
    await Then('the nominated account holder name, account number and sort code are displayed', null, { nominatedAccountPage }); 
  });

  test('Change details opens a prefilled secure message', async ({ When, Then, And, nominatedAccountPage, noticeToWithdrawPage }) => { 
    await When('the user opens nominated accounts from Move Money', null, { nominatedAccountPage }); 
    await And('the user selects the first withdrawal account', null, { nominatedAccountPage }); 
    await And('the user clicks change details on the nominated account', null, { nominatedAccountPage }); 
    await Then('a secure message with subject "Change Nominated account" is displayed', null, { noticeToWithdrawPage }); 
  });

  test('Back to accounts from the nominated account', { tag: ['@known-defect'] }, async ({ When, Then, And, nominatedAccountPage, page }) => { 
    await When('the user opens nominated accounts from Move Money', null, { nominatedAccountPage }); 
    await And('the user selects the first withdrawal account', null, { nominatedAccountPage }); 
    await And('the user clicks back to accounts on the nominated account', null, { nominatedAccountPage }); 
    await Then('the accounts list screen is displayed', null, { page }); 
  });

  test('No details are shown until a withdrawal account is selected', async ({ When, Then, nominatedAccountPage }) => { 
    await When('the user opens nominated accounts from Move Money', null, { nominatedAccountPage }); 
    await Then('no nominated account details are displayed', null, { nominatedAccountPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\nominatedaccount.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":11,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When the user opens nominated accounts from Move Money","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And the user selects the first withdrawal account","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the nominated account holder name, account number and sort code are displayed","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When the user opens nominated accounts from Move Money","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"And the user selects the first withdrawal account","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And the user clicks change details on the nominated account","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then a secure message with subject \"Change Nominated account\" is displayed","stepMatchArguments":[{"group":{"start":30,"value":"\"Change Nominated account\"","children":[{"start":31,"value":"Change Nominated account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":23,"pickleLine":24,"tags":["@known-defect"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When the user opens nominated accounts from Move Money","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"And the user selects the first withdrawal account","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"And the user clicks back to accounts on the nominated account","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then the accounts list screen is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":30,"pickleLine":32,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"When the user opens nominated accounts from Move Money","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then no nominated account details are displayed","stepMatchArguments":[]}]},
]; // bdd-data-end