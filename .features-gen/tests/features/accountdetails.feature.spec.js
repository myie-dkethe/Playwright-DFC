// Generated from: tests\features\accountdetails.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Account Details', () => {

  test.beforeEach('Background', async ({ Given, And, accountsPage, signInPage }, testInfo) => { if (testInfo.error) return;
    await Given('the user is logged in', null, { signInPage }); 
    await And('the user opens the first active account\'s details from the accounts list', null, { accountsPage }); 
  });
  
  test('Account details show the same account and balance as the accounts list', async ({ Then, And, accountsPage }) => { 
    await Then('the account details show the account name, number and balance from the accounts list', null, { accountsPage }); 
    await And('the Summary tab is selected', null, { accountsPage }); 
  });

  test('Switch between the Summary and Transactions tabs', async ({ When, Then, accountsPage }) => { 
    await When('the user opens the transactions tab', null, { accountsPage }); 
    await Then('the Transactions tab is selected', null, { accountsPage }); 
    await When('the user opens the summary tab', null, { accountsPage }); 
    await Then('the Summary tab is selected', null, { accountsPage }); 
  });

  test('Matured account banner opens maturity options for the same account', async ({ When, Then, And, accountsPage, maturityOptionsPage }) => { 
    await Then('the matured account banner is displayed', null, { accountsPage }); 
    await When('the user clicks view maturity options on the account details', null, { accountsPage }); 
    await Then('the maturity options screen is displayed', null, { maturityOptionsPage }); 
    await And('the maturity options are for the same account', null, { accountsPage, maturityOptionsPage }); 
  });

  test('Account options list for an active account', async ({ Then, And, accountsPage }) => { 
    await Then('the account options are', {"dataTable":{"rows":[{"cells":[{"value":"Please select"}]},{"cells":[{"value":"View nominated account"}]},{"cells":[{"value":"Send secure message"}]},{"cells":[{"value":"Notice to withdraw"}]}]}}, { accountsPage }); 
    await And('"Please select" is the selected account option', null, { accountsPage }); 
  });

  test('View nominated account from account options', async ({ When, Then, And, accountsPage, nominatedAccountPage, page }) => { 
    await When('the user chooses the account option "View nominated account"', null, { accountsPage }); 
    await Then('the "Your nominated account" screen is displayed', null, { page }); 
    await And('the nominated account screen has the same account selected', null, { accountsPage, nominatedAccountPage }); 
    await And('the nominated account holder name, account number and sort code are displayed', null, { nominatedAccountPage }); 
  });

  test('Change nominated account details from account options', async ({ When, Then, And, accountsPage, nominatedAccountPage, noticeToWithdrawPage }) => { 
    await When('the user chooses the account option "View nominated account"', null, { accountsPage }); 
    await And('the user clicks change details on the nominated account', null, { nominatedAccountPage }); 
    await Then('a secure message with subject "Change Nominated account" is displayed', null, { noticeToWithdrawPage }); 
  });

  test('Send secure message from account options', async ({ When, Then, And, accountsPage, messagePage, page }) => { 
    await When('the user chooses the account option "Send secure message"', null, { accountsPage }); 
    await Then('the "Send a new message" screen is displayed', null, { page }); 
    await And('the secure message related account is the same account', null, { accountsPage, messagePage }); 
    await And('no secure message subject is selected', null, { messagePage }); 
  });

  test('Return to messages from a secure message opened from account options', async ({ When, Then, And, accountsPage, messagePage }) => { 
    await When('the user chooses the account option "Send secure message"', null, { accountsPage }); 
    await And('the user clicks return to messages on the new message form', null, { messagePage }); 
    await Then('messages screen should be displayed', null, { messagePage }); 
  });

  test('Notice to withdraw from account options', async ({ When, Then, And, accountsPage, noticeToWithdrawPage, page }) => { 
    await When('the user chooses the account option "Notice to withdraw"', null, { accountsPage }); 
    await Then('the "Notice to withdraw" screen is displayed', null, { page }); 
    await And('the notice to withdraw screen has the same account selected', null, { accountsPage, noticeToWithdrawPage }); 
  });

  test('Create a new notice from account options', async ({ When, Then, And, accountsPage, noticeToWithdrawPage }) => { 
    await When('the user chooses the account option "Notice to withdraw"', null, { accountsPage }); 
    await And('the user clicks create a new notice', null, { noticeToWithdrawPage }); 
    await Then('the withdrawal details are for the same account', null, { accountsPage, noticeToWithdrawPage }); 
  });

  test('Sidebar lists every account and marks the one being viewed', async ({ Then, And, accountsPage }) => { 
    await Then('the sidebar lists the account being viewed with its balance', null, { accountsPage }); 
    await And('the sidebar lists the other accounts with their balances', null, { accountsPage }); 
  });

  test('Open another account from the sidebar', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens another account from the sidebar', null, { accountsPage }); 
    await Then('the account details are shown for that account', null, { accountsPage }); 
    await And('the sidebar marks that account as the one being viewed', null, { accountsPage }); 
  });

  test('Closed account details', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first closed account\'s details', null, { accountsPage }); 
    await Then('the account balance is "£0.00"', null, { accountsPage }); 
    await And('the matured account banner is not displayed', null, { accountsPage }); 
    await And('the account options are', {"dataTable":{"rows":[{"cells":[{"value":"Please select"}]},{"cells":[{"value":"View nominated account"}]},{"cells":[{"value":"Send secure message"}]}]}}, { accountsPage }); 
  });

  test('Closed account transaction history', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first closed account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await Then('the transactions are sorted newest first', null, { accountsPage }); 
  });

  test('Notice to withdraw is not offered for a closed account', async ({ When, Then, accountsPage }) => { 
    await When('the user opens the first closed account\'s details', null, { accountsPage }); 
    await Then('the account option "Notice to withdraw" is not available', null, { accountsPage }); 
  });

  test('Choosing "Please select" in account options does not navigate', async ({ When, Then, accountsPage }) => { 
    await When('the user chooses the account option "Please select"', null, { accountsPage }); 
    await Then('the user stays on the account details', null, { accountsPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\accountdetails.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then the account details show the account name, number and balance from the accounts list","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And the Summary tab is selected","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then the Transactions tab is selected","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When the user opens the summary tab","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then the Summary tab is selected","stepMatchArguments":[]}]},
  {"pwTestLine":23,"pickleLine":24,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then the matured account banner is displayed","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When the user clicks view maturity options on the account details","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"Then the maturity options screen is displayed","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"And the maturity options are for the same account","stepMatchArguments":[]}]},
  {"pwTestLine":30,"pickleLine":32,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":33,"keywordType":"Outcome","textWithKeyword":"Then the account options are","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"And \"Please select\" is the selected account option","stepMatchArguments":[{"group":{"start":0,"value":"\"Please select\"","children":[{"start":1,"value":"Please select","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":35,"pickleLine":40,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When the user chooses the account option \"View nominated account\"","stepMatchArguments":[{"group":{"start":36,"value":"\"View nominated account\"","children":[{"start":37,"value":"View nominated account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then the \"Your nominated account\" screen is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Your nominated account\"","children":[{"start":5,"value":"Your nominated account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"And the nominated account screen has the same account selected","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"And the nominated account holder name, account number and sort code are displayed","stepMatchArguments":[]}]},
  {"pwTestLine":42,"pickleLine":46,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"When the user chooses the account option \"View nominated account\"","stepMatchArguments":[{"group":{"start":36,"value":"\"View nominated account\"","children":[{"start":37,"value":"View nominated account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":48,"keywordType":"Action","textWithKeyword":"And the user clicks change details on the nominated account","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Then a secure message with subject \"Change Nominated account\" is displayed","stepMatchArguments":[{"group":{"start":30,"value":"\"Change Nominated account\"","children":[{"start":31,"value":"Change Nominated account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":48,"pickleLine":51,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"When the user chooses the account option \"Send secure message\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Send secure message\"","children":[{"start":37,"value":"Send secure message","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":50,"gherkinStepLine":53,"keywordType":"Outcome","textWithKeyword":"Then the \"Send a new message\" screen is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Send a new message\"","children":[{"start":5,"value":"Send a new message","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":51,"gherkinStepLine":54,"keywordType":"Outcome","textWithKeyword":"And the secure message related account is the same account","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":55,"keywordType":"Outcome","textWithKeyword":"And no secure message subject is selected","stepMatchArguments":[]}]},
  {"pwTestLine":55,"pickleLine":57,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":58,"keywordType":"Action","textWithKeyword":"When the user chooses the account option \"Send secure message\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Send secure message\"","children":[{"start":37,"value":"Send secure message","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":57,"gherkinStepLine":59,"keywordType":"Action","textWithKeyword":"And the user clicks return to messages on the new message form","stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":60,"keywordType":"Outcome","textWithKeyword":"Then messages screen should be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":61,"pickleLine":62,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":63,"keywordType":"Action","textWithKeyword":"When the user chooses the account option \"Notice to withdraw\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Notice to withdraw\"","children":[{"start":37,"value":"Notice to withdraw","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":63,"gherkinStepLine":64,"keywordType":"Outcome","textWithKeyword":"Then the \"Notice to withdraw\" screen is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Notice to withdraw\"","children":[{"start":5,"value":"Notice to withdraw","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":64,"gherkinStepLine":65,"keywordType":"Outcome","textWithKeyword":"And the notice to withdraw screen has the same account selected","stepMatchArguments":[]}]},
  {"pwTestLine":67,"pickleLine":67,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":68,"gherkinStepLine":68,"keywordType":"Action","textWithKeyword":"When the user chooses the account option \"Notice to withdraw\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Notice to withdraw\"","children":[{"start":37,"value":"Notice to withdraw","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":69,"gherkinStepLine":69,"keywordType":"Action","textWithKeyword":"And the user clicks create a new notice","stepMatchArguments":[]},{"pwStepLine":70,"gherkinStepLine":70,"keywordType":"Outcome","textWithKeyword":"Then the withdrawal details are for the same account","stepMatchArguments":[]}]},
  {"pwTestLine":73,"pickleLine":74,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":75,"keywordType":"Outcome","textWithKeyword":"Then the sidebar lists the account being viewed with its balance","stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":76,"keywordType":"Outcome","textWithKeyword":"And the sidebar lists the other accounts with their balances","stepMatchArguments":[]}]},
  {"pwTestLine":78,"pickleLine":78,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":79,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"When the user opens another account from the sidebar","stepMatchArguments":[]},{"pwStepLine":80,"gherkinStepLine":80,"keywordType":"Outcome","textWithKeyword":"Then the account details are shown for that account","stepMatchArguments":[]},{"pwStepLine":81,"gherkinStepLine":81,"keywordType":"Outcome","textWithKeyword":"And the sidebar marks that account as the one being viewed","stepMatchArguments":[]}]},
  {"pwTestLine":84,"pickleLine":85,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":85,"gherkinStepLine":86,"keywordType":"Action","textWithKeyword":"When the user opens the first closed account's details","stepMatchArguments":[]},{"pwStepLine":86,"gherkinStepLine":87,"keywordType":"Outcome","textWithKeyword":"Then the account balance is \"£0.00\"","stepMatchArguments":[{"group":{"start":23,"value":"\"£0.00\"","children":[{"start":24,"value":"£0.00","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":87,"gherkinStepLine":88,"keywordType":"Outcome","textWithKeyword":"And the matured account banner is not displayed","stepMatchArguments":[]},{"pwStepLine":88,"gherkinStepLine":89,"keywordType":"Outcome","textWithKeyword":"And the account options are","stepMatchArguments":[]}]},
  {"pwTestLine":91,"pickleLine":94,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":92,"gherkinStepLine":95,"keywordType":"Action","textWithKeyword":"When the user opens the first closed account's details","stepMatchArguments":[]},{"pwStepLine":93,"gherkinStepLine":96,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":94,"gherkinStepLine":97,"keywordType":"Outcome","textWithKeyword":"Then the transactions are sorted newest first","stepMatchArguments":[]}]},
  {"pwTestLine":97,"pickleLine":101,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":98,"gherkinStepLine":102,"keywordType":"Action","textWithKeyword":"When the user opens the first closed account's details","stepMatchArguments":[]},{"pwStepLine":99,"gherkinStepLine":103,"keywordType":"Outcome","textWithKeyword":"Then the account option \"Notice to withdraw\" is not available","stepMatchArguments":[{"group":{"start":19,"value":"\"Notice to withdraw\"","children":[{"start":20,"value":"Notice to withdraw","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":102,"pickleLine":105,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And the user opens the first active account's details from the accounts list","isBg":true,"stepMatchArguments":[]},{"pwStepLine":103,"gherkinStepLine":106,"keywordType":"Action","textWithKeyword":"When the user chooses the account option \"Please select\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Please select\"","children":[{"start":37,"value":"Please select","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":104,"gherkinStepLine":107,"keywordType":"Outcome","textWithKeyword":"Then the user stays on the account details","stepMatchArguments":[]}]},
]; // bdd-data-end