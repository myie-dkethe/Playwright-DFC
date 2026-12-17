// Generated from: tests\features\accounts.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Accounts', () => {

  test.beforeEach('Background', async ({ Given, And, page, signInPage }, testInfo) => { if (testInfo.error) return;
    await Given('the user is logged in', null, { signInPage }); 
    await And('the accounts list screen is displayed', null, { page }); 
  });
  
  test('Active accounts are shown by default', async ({ Then, And, accountsPage }) => { 
    await Then('the active accounts filter is selected', null, { accountsPage }); 
    await And('the balance notice is displayed', null, { accountsPage }); 
    await And('at least one account is listed with its account number', null, { accountsPage }); 
  });

  test('View closed accounts and switch back', async ({ When, Then, And, accountsPage }) => { 
    await When('the user views closed accounts', null, { accountsPage }); 
    await Then('the closed accounts filter is selected', null, { accountsPage }); 
    await And('at least one account is listed with its account number', null, { accountsPage }); 
    await When('the user views active accounts', null, { accountsPage }); 
    await Then('the active accounts filter is selected', null, { accountsPage }); 
  });

  test('Account details summary', async ({ When, Then, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await Then('the account summary shows the balance, AER, interest paid, next interest date and notice period', null, { accountsPage }); 
  });

  test('Transactions are listed newest first and can be reversed', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await Then('the transactions are sorted newest first', null, { accountsPage }); 
    await And('the transaction actions are displayed', null, { accountsPage }); 
    await When('the user reverses the transaction sort order', null, { accountsPage }); 
    await Then('the transactions are sorted oldest first', null, { accountsPage }); 
  });

  test('Filter transactions by a date range', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await And('the user filters transactions from 3 months ago to today', null, { accountsPage }); 
    await Then('only transactions within the date range are listed', null, { accountsPage }); 
  });

  test('Transaction rows show the amount in/out and balance', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await Then('each transaction shows a date, description, amount in/out and balance', null, { accountsPage }); 
  });

  test('Download transactions as a PDF statement', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await And('the user downloads the statement', null, { accountsPage }); 
    await Then('a PDF statement for the account is downloaded', null, { accountsPage }); 
  });

  test('Download a PDF statement for a date range', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await And('the user filters transactions from 3 months ago to today', null, { accountsPage }); 
    await And('the user downloads the statement', null, { accountsPage }); 
    await Then('a PDF statement for the account is downloaded', null, { accountsPage }); 
    await And('the statement file name covers the selected date range', null, { accountsPage }); 
  });

  test('Export transactions as CSV', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await And('the user exports the transactions', null, { accountsPage }); 
    await Then('a CSV file of the transactions is downloaded', null, { accountsPage }); 
    await And('the CSV contains the same transactions as the screen', null, { accountsPage }); 
  });

  test('Export transactions as CSV for a date range', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await And('the user filters transactions from 3 months ago to today', null, { accountsPage }); 
    await And('the user exports the transactions', null, { accountsPage }); 
    await Then('a CSV file of the transactions is downloaded', null, { accountsPage }); 
    await And('the CSV covers the selected date range', null, { accountsPage }); 
    await And('the CSV contains the same transactions as the screen', null, { accountsPage }); 
  });

  test('Print transactions opens the browser print dialog', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await And('the user prints the transactions', null, { accountsPage }); 
    await Then('the browser print dialog is opened', null, { accountsPage }); 
  });

  test.describe('Account options - <option>', () => {

    test('Account options - View nominated account', async ({ When, Then, And, accountsPage, page }) => { 
      await When('the user opens the first account\'s details', null, { accountsPage }); 
      await And('the user chooses the account option "View nominated account"', null, { accountsPage }); 
      await Then('the "Your nominated account" screen is displayed', null, { page }); 
    });

    test('Account options - Send secure message', async ({ When, Then, And, accountsPage, page }) => { 
      await When('the user opens the first account\'s details', null, { accountsPage }); 
      await And('the user chooses the account option "Send secure message"', null, { accountsPage }); 
      await Then('the "Send a new message" screen is displayed', null, { page }); 
    });

    test('Account options - Notice to withdraw', async ({ When, Then, And, accountsPage, page }) => { 
      await When('the user opens the first account\'s details', null, { accountsPage }); 
      await And('the user chooses the account option "Notice to withdraw"', null, { accountsPage }); 
      await Then('the "Notice to withdraw" screen is displayed', null, { page }); 
    });

  });

  test('Transaction date range with no dates', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await And('the user clears the transaction date range and updates', null, { accountsPage }); 
    await Then('the transaction start date error "Please enter a date." is displayed', null, { accountsPage }); 
    await And('the transaction end date error "Please enter a date." is displayed', null, { accountsPage }); 
  });

  test('Transaction start date after the end date', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await And('the user filters transactions from today to 3 months ago', null, { accountsPage }); 
    await Then('the transaction start date error "Start date must be less than or equal to the end date" is displayed', null, { accountsPage }); 
    await And('the transaction end date error "End date must be greater than or equal to the start date." is displayed', null, { accountsPage }); 
  });

  test('Transaction end date in the future', async ({ When, Then, And, accountsPage }) => { 
    await When('the user opens the first account\'s details', null, { accountsPage }); 
    await And('the user opens the transactions tab', null, { accountsPage }); 
    await And('the user filters transactions from 1 months ago to 1 months ahead', null, { accountsPage }); 
    await Then('the transaction end date error "End date cannot be a future date." is displayed', null, { accountsPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\accounts.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then the active accounts filter is selected","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"And the balance notice is displayed","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"And at least one account is listed with its account number","stepMatchArguments":[]}]},
  {"pwTestLine":17,"pickleLine":15,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When the user views closed accounts","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then the closed accounts filter is selected","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"And at least one account is listed with its account number","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When the user views active accounts","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then the active accounts filter is selected","stepMatchArguments":[]}]},
  {"pwTestLine":25,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then the account summary shows the balance, AER, interest paid, next interest date and notice period","stepMatchArguments":[]}]},
  {"pwTestLine":30,"pickleLine":26,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then the transactions are sorted newest first","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"And the transaction actions are displayed","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"When the user reverses the transaction sort order","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":32,"keywordType":"Outcome","textWithKeyword":"Then the transactions are sorted oldest first","stepMatchArguments":[]}]},
  {"pwTestLine":39,"pickleLine":34,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":35,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"And the user filters transactions from 3 months ago to today","stepMatchArguments":[{"group":{"start":35,"value":"3","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":43,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"Then only transactions within the date range are listed","stepMatchArguments":[]}]},
  {"pwTestLine":46,"pickleLine":40,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then each transaction shows a date, description, amount in/out and balance","stepMatchArguments":[]}]},
  {"pwTestLine":52,"pickleLine":45,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":48,"keywordType":"Action","textWithKeyword":"And the user downloads the statement","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Then a PDF statement for the account is downloaded","stepMatchArguments":[]}]},
  {"pwTestLine":59,"pickleLine":51,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":53,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":54,"keywordType":"Action","textWithKeyword":"And the user filters transactions from 3 months ago to today","stepMatchArguments":[{"group":{"start":35,"value":"3","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":63,"gherkinStepLine":55,"keywordType":"Action","textWithKeyword":"And the user downloads the statement","stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":56,"keywordType":"Outcome","textWithKeyword":"Then a PDF statement for the account is downloaded","stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":57,"keywordType":"Outcome","textWithKeyword":"And the statement file name covers the selected date range","stepMatchArguments":[]}]},
  {"pwTestLine":68,"pickleLine":59,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":69,"gherkinStepLine":60,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":70,"gherkinStepLine":61,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":62,"keywordType":"Action","textWithKeyword":"And the user exports the transactions","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":63,"keywordType":"Outcome","textWithKeyword":"Then a CSV file of the transactions is downloaded","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":64,"keywordType":"Outcome","textWithKeyword":"And the CSV contains the same transactions as the screen","stepMatchArguments":[]}]},
  {"pwTestLine":76,"pickleLine":66,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":67,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":68,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":79,"gherkinStepLine":69,"keywordType":"Action","textWithKeyword":"And the user filters transactions from 3 months ago to today","stepMatchArguments":[{"group":{"start":35,"value":"3","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":80,"gherkinStepLine":70,"keywordType":"Action","textWithKeyword":"And the user exports the transactions","stepMatchArguments":[]},{"pwStepLine":81,"gherkinStepLine":71,"keywordType":"Outcome","textWithKeyword":"Then a CSV file of the transactions is downloaded","stepMatchArguments":[]},{"pwStepLine":82,"gherkinStepLine":72,"keywordType":"Outcome","textWithKeyword":"And the CSV covers the selected date range","stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":73,"keywordType":"Outcome","textWithKeyword":"And the CSV contains the same transactions as the screen","stepMatchArguments":[]}]},
  {"pwTestLine":86,"pickleLine":75,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":87,"gherkinStepLine":76,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":88,"gherkinStepLine":77,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":89,"gherkinStepLine":78,"keywordType":"Action","textWithKeyword":"And the user prints the transactions","stepMatchArguments":[]},{"pwStepLine":90,"gherkinStepLine":79,"keywordType":"Outcome","textWithKeyword":"Then the browser print dialog is opened","stepMatchArguments":[]}]},
  {"pwTestLine":95,"pickleLine":88,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":96,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":97,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"And the user chooses the account option \"View nominated account\"","stepMatchArguments":[{"group":{"start":36,"value":"\"View nominated account\"","children":[{"start":37,"value":"View nominated account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":98,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"Then the \"Your nominated account\" screen is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Your nominated account\"","children":[{"start":5,"value":"Your nominated account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":101,"pickleLine":89,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":102,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":103,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"And the user chooses the account option \"Send secure message\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Send secure message\"","children":[{"start":37,"value":"Send secure message","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":104,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"Then the \"Send a new message\" screen is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Send a new message\"","children":[{"start":5,"value":"Send a new message","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":107,"pickleLine":90,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":108,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"And the user chooses the account option \"Notice to withdraw\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Notice to withdraw\"","children":[{"start":37,"value":"Notice to withdraw","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":110,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"Then the \"Notice to withdraw\" screen is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Notice to withdraw\"","children":[{"start":5,"value":"Notice to withdraw","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":115,"pickleLine":94,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":116,"gherkinStepLine":95,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":117,"gherkinStepLine":96,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":118,"gherkinStepLine":97,"keywordType":"Action","textWithKeyword":"And the user clears the transaction date range and updates","stepMatchArguments":[]},{"pwStepLine":119,"gherkinStepLine":98,"keywordType":"Outcome","textWithKeyword":"Then the transaction start date error \"Please enter a date.\" is displayed","stepMatchArguments":[{"group":{"start":33,"value":"\"Please enter a date.\"","children":[{"start":34,"value":"Please enter a date.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":120,"gherkinStepLine":99,"keywordType":"Outcome","textWithKeyword":"And the transaction end date error \"Please enter a date.\" is displayed","stepMatchArguments":[{"group":{"start":31,"value":"\"Please enter a date.\"","children":[{"start":32,"value":"Please enter a date.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":123,"pickleLine":101,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":124,"gherkinStepLine":102,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":125,"gherkinStepLine":103,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":126,"gherkinStepLine":104,"keywordType":"Action","textWithKeyword":"And the user filters transactions from today to 3 months ago","stepMatchArguments":[{"group":{"start":44,"value":"3","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":127,"gherkinStepLine":105,"keywordType":"Outcome","textWithKeyword":"Then the transaction start date error \"Start date must be less than or equal to the end date\" is displayed","stepMatchArguments":[{"group":{"start":33,"value":"\"Start date must be less than or equal to the end date\"","children":[{"start":34,"value":"Start date must be less than or equal to the end date","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":128,"gherkinStepLine":106,"keywordType":"Outcome","textWithKeyword":"And the transaction end date error \"End date must be greater than or equal to the start date.\" is displayed","stepMatchArguments":[{"group":{"start":31,"value":"\"End date must be greater than or equal to the start date.\"","children":[{"start":32,"value":"End date must be greater than or equal to the start date.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":131,"pickleLine":108,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And the accounts list screen is displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":132,"gherkinStepLine":109,"keywordType":"Action","textWithKeyword":"When the user opens the first account's details","stepMatchArguments":[]},{"pwStepLine":133,"gherkinStepLine":110,"keywordType":"Action","textWithKeyword":"And the user opens the transactions tab","stepMatchArguments":[]},{"pwStepLine":134,"gherkinStepLine":111,"keywordType":"Action","textWithKeyword":"And the user filters transactions from 1 months ago to 1 months ahead","stepMatchArguments":[{"group":{"start":35,"value":"1","children":[]},"parameterTypeName":"int"},{"group":{"start":51,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":135,"gherkinStepLine":112,"keywordType":"Outcome","textWithKeyword":"Then the transaction end date error \"End date cannot be a future date.\" is displayed","stepMatchArguments":[{"group":{"start":31,"value":"\"End date cannot be a future date.\"","children":[{"start":32,"value":"End date cannot be a future date.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end