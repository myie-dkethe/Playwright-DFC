// Generated from: tests\features\navigation.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Navigation and Sign Out', () => {

  test('Header shows the customer name and sign out', async ({ Given, Then, And, accountsPage, signInPage }) => { 
    await Given('the user is logged in', null, { signInPage }); 
    await Then('the header greets the customer by name', null, { accountsPage }); 
    await And('the sign out button is displayed', null, { accountsPage }); 
  });

  test.describe('Main menu - <item>', () => {

    test('Main menu - My Accounts', async ({ Given, When, Then, accountsPage, page, signInPage }) => { 
      await Given('the user is logged in', null, { signInPage }); 
      await When('the user clicks the "My Accounts" menu item', null, { accountsPage }); 
      await Then('the "Accounts" page heading is displayed', null, { page }); 
    });

    test('Main menu - My Services', async ({ Given, When, Then, accountsPage, page, signInPage }) => { 
      await Given('the user is logged in', null, { signInPage }); 
      await When('the user clicks the "My Services" menu item', null, { accountsPage }); 
      await Then('the "My services" page heading is displayed', null, { page }); 
    });

    test('Main menu - My Messages', async ({ Given, When, Then, accountsPage, page, signInPage }) => { 
      await Given('the user is logged in', null, { signInPage }); 
      await When('the user clicks the "My Messages" menu item', null, { accountsPage }); 
      await Then('the "Messages" page heading is displayed', null, { page }); 
    });

    test('Main menu - Move Money', async ({ Given, When, Then, accountsPage, page, signInPage }) => { 
      await Given('the user is logged in', null, { signInPage }); 
      await When('the user clicks the "Move Money" menu item', null, { accountsPage }); 
      await Then('the "Move money" page heading is displayed', null, { page }); 
    });

    test('Main menu - Apply', async ({ Given, When, Then, accountsPage, page, signInPage }) => { 
      await Given('the user is logged in', null, { signInPage }); 
      await When('the user clicks the "Apply" menu item', null, { accountsPage }); 
      await Then('the "Apply for a new online product" page heading is displayed', null, { page }); 
    });

  });

  test('Help menu item opens the help site in a new window', async ({ Given, Then, accountsPage, signInPage }) => { 
    await Given('the user is logged in', null, { signInPage }); 
    await Then('the Help menu item points to "https://www.dfcapital.co.uk/help/" and opens in a new window', null, { accountsPage }); 
  });

  test('Sign out', async ({ Given, When, Then, accountsPage, signInPage }) => { 
    await Given('the user is logged in', null, { signInPage }); 
    await When('the user signs out', null, { accountsPage }); 
    await Then('the signed out screen is displayed', null, { accountsPage }); 
  });

  test('Signed-out user cannot go back into their accounts', async ({ Given, When, Then, And, accountsPage, signInPage }) => { 
    await Given('the user is logged in', null, { signInPage }); 
    await When('the user signs out', null, { accountsPage }); 
    await And('the user opens the accounts page directly', null, { accountsPage }); 
    await Then('the user is not shown any account details', null, { accountsPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\navigation.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user is logged in","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then the header greets the customer by name","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the sign out button is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":18,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"Given the user is logged in","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When the user clicks the \"My Accounts\" menu item","stepMatchArguments":[{"group":{"start":20,"value":"\"My Accounts\"","children":[{"start":21,"value":"My Accounts","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the \"Accounts\" page heading is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Accounts\"","children":[{"start":5,"value":"Accounts","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":19,"tags":[],"steps":[{"pwStepLine":21,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"Given the user is logged in","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When the user clicks the \"My Services\" menu item","stepMatchArguments":[{"group":{"start":20,"value":"\"My Services\"","children":[{"start":21,"value":"My Services","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the \"My services\" page heading is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"My services\"","children":[{"start":5,"value":"My services","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":26,"pickleLine":20,"tags":[],"steps":[{"pwStepLine":27,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"Given the user is logged in","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When the user clicks the \"My Messages\" menu item","stepMatchArguments":[{"group":{"start":20,"value":"\"My Messages\"","children":[{"start":21,"value":"My Messages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the \"Messages\" page heading is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Messages\"","children":[{"start":5,"value":"Messages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":32,"pickleLine":21,"tags":[],"steps":[{"pwStepLine":33,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"Given the user is logged in","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When the user clicks the \"Move Money\" menu item","stepMatchArguments":[{"group":{"start":20,"value":"\"Move Money\"","children":[{"start":21,"value":"Move Money","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the \"Move money\" page heading is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Move money\"","children":[{"start":5,"value":"Move money","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":38,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":39,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"Given the user is logged in","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When the user clicks the \"Apply\" menu item","stepMatchArguments":[{"group":{"start":20,"value":"\"Apply\"","children":[{"start":21,"value":"Apply","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":41,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the \"Apply for a new online product\" page heading is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Apply for a new online product\"","children":[{"start":5,"value":"Apply for a new online product","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":46,"pickleLine":24,"tags":[],"steps":[{"pwStepLine":47,"gherkinStepLine":25,"keywordType":"Context","textWithKeyword":"Given the user is logged in","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then the Help menu item points to \"https://www.dfcapital.co.uk/help/\" and opens in a new window","stepMatchArguments":[{"group":{"start":29,"value":"\"https://www.dfcapital.co.uk/help/\"","children":[{"start":30,"value":"https://www.dfcapital.co.uk/help/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":51,"pickleLine":28,"tags":[],"steps":[{"pwStepLine":52,"gherkinStepLine":29,"keywordType":"Context","textWithKeyword":"Given the user is logged in","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":30,"keywordType":"Action","textWithKeyword":"When the user signs out","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":31,"keywordType":"Outcome","textWithKeyword":"Then the signed out screen is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":57,"pickleLine":35,"tags":[],"steps":[{"pwStepLine":58,"gherkinStepLine":36,"keywordType":"Context","textWithKeyword":"Given the user is logged in","stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"When the user signs out","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"And the user opens the accounts page directly","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":39,"keywordType":"Outcome","textWithKeyword":"Then the user is not shown any account details","stepMatchArguments":[]}]},
]; // bdd-data-end