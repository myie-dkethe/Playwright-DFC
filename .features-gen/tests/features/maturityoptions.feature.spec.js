// Generated from: tests\features\maturityoptions.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Maturity Options', () => {

  test.beforeEach('Background', async ({ Given, maturityOptionsPage, signInPage }, testInfo) => { if (testInfo.error) return;
    await Given('the user is on the maturity options screen', null, { maturityOptionsPage, signInPage }); 
  });
  
  test('Maturity options screen is displayed correctly', async ({ Then, And, maturityOptionsPage }) => { 
    await Then('the maturity options screen shows the account number and available balance', null, { maturityOptionsPage }); 
    await And('all three maturity options are displayed', null, { maturityOptionsPage }); 
    await And('the partial balance amount field is disabled', null, { maturityOptionsPage }); 
  });

  test('Option 1 - Transfer the full balance into a new account', async ({ When, Then, And, maturityOptionsPage }) => { 
    await When('the user selects the maturity option "new account"', null, { maturityOptionsPage }); 
    await And('the user clicks continue on maturity options', null, { maturityOptionsPage }); 
    await Then('the "Transfer all funds into a new account" product list is displayed', null, { maturityOptionsPage }); 
    await When('the user selects the first product', null, { maturityOptionsPage }); 
    await Then('the maturity review screen shows the selected product with amount "Full balance"', null, { maturityOptionsPage }); 
    await And('the maturity option request is not submitted', null, { maturityOptionsPage }); 
    await When('the user cancels the maturity option request', null, { maturityOptionsPage }); 
    await Then('the maturity options screen is displayed', null, { maturityOptionsPage }); 
  });

  test('Option 2 - Withdraw the entire balance to the nominated account', async ({ When, Then, And, maturityOptionsPage }) => { 
    await When('the user selects the maturity option "entire balance"', null, { maturityOptionsPage }); 
    await And('the user clicks continue on maturity options', null, { maturityOptionsPage }); 
    await Then('the maturity review screen shows the nominated account with amount "Full Balance"', null, { maturityOptionsPage }); 
    await And('the maturity option request is not submitted', null, { maturityOptionsPage }); 
    await When('the user cancels the maturity option request', null, { maturityOptionsPage }); 
    await Then('the maturity options screen is displayed', null, { maturityOptionsPage }); 
  });

  test('Option 3 - Withdraw a partial balance and reinvest the remaining funds', async ({ When, Then, And, maturityOptionsPage }) => { 
    await When('the user selects the maturity option "partial balance"', null, { maturityOptionsPage }); 
    await And('the user enters a maturity amount of "100"', null, { maturityOptionsPage }); 
    await And('the user clicks continue on maturity options', null, { maturityOptionsPage }); 
    await Then('the "Transfer remaining funds into a new account" product list is displayed', null, { maturityOptionsPage }); 
    await When('the user selects the first product', null, { maturityOptionsPage }); 
    await Then('the maturity review screen is displayed', null, { maturityOptionsPage }); 
    await And('the maturity option request is not submitted', null, { maturityOptionsPage }); 
    await When('the user cancels the maturity option request', null, { maturityOptionsPage }); 
    await Then('the maturity options screen is displayed', null, { maturityOptionsPage }); 
  });

  test('Back to options from the product list', async ({ When, Then, And, maturityOptionsPage }) => { 
    await When('the user selects the maturity option "new account"', null, { maturityOptionsPage }); 
    await And('the user clicks continue on maturity options', null, { maturityOptionsPage }); 
    await And('the user clicks back to options', null, { maturityOptionsPage }); 
    await Then('the maturity options screen is displayed', null, { maturityOptionsPage }); 
  });

  test('Cancel on the maturity options screen returns to accounts', async ({ When, Then, maturityOptionsPage, page }) => { 
    await When('the user clicks cancel on maturity options', null, { maturityOptionsPage }); 
    await Then('the accounts list screen is displayed', null, { page }); 
  });

  test('Continue without selecting a maturity option', async ({ When, Then, And, maturityOptionsPage }) => { 
    await When('the user clicks continue on maturity options', null, { maturityOptionsPage }); 
    await Then('the maturity option error "Please confirm your option" is displayed', null, { maturityOptionsPage }); 
    await And('the user remains on the maturity options screen', null, { maturityOptionsPage }); 
  });

  test.describe('Partial balance amount validation - <case>', () => {

    test('Partial balance amount validation - no amount', async ({ When, Then, And, maturityOptionsPage }) => { 
      await When('the user selects the maturity option "partial balance"', null, { maturityOptionsPage }); 
      await And('the user enters a maturity amount of ""', null, { maturityOptionsPage }); 
      await And('the user clicks continue on maturity options', null, { maturityOptionsPage }); 
      await Then('the maturity amount error "Please enter an amount" is displayed', null, { maturityOptionsPage }); 
      await And('the user remains on the maturity options screen', null, { maturityOptionsPage }); 
    });

    test('Partial balance amount validation - zero amount', async ({ When, Then, And, maturityOptionsPage }) => { 
      await When('the user selects the maturity option "partial balance"', null, { maturityOptionsPage }); 
      await And('the user enters a maturity amount of "0"', null, { maturityOptionsPage }); 
      await And('the user clicks continue on maturity options', null, { maturityOptionsPage }); 
      await Then('the maturity amount error "Please enter an amount" is displayed', null, { maturityOptionsPage }); 
      await And('the user remains on the maturity options screen', null, { maturityOptionsPage }); 
    });

    test('Partial balance amount validation - more than the balance', async ({ When, Then, And, maturityOptionsPage }) => { 
      await When('the user selects the maturity option "partial balance"', null, { maturityOptionsPage }); 
      await And('the user enters a maturity amount of "OVER_BALANCE"', null, { maturityOptionsPage }); 
      await And('the user clicks continue on maturity options', null, { maturityOptionsPage }); 
      await Then('the maturity amount error "Please enter an amount less than your full balance" is displayed', null, { maturityOptionsPage }); 
      await And('the user remains on the maturity options screen', null, { maturityOptionsPage }); 
    });

    test('Partial balance amount validation - equal to the balance', async ({ When, Then, And, maturityOptionsPage }) => { 
      await When('the user selects the maturity option "partial balance"', null, { maturityOptionsPage }); 
      await And('the user enters a maturity amount of "FULL_BALANCE"', null, { maturityOptionsPage }); 
      await And('the user clicks continue on maturity options', null, { maturityOptionsPage }); 
      await Then('the maturity amount error "Please select the second option to transfer your full balance into your nominated account" is displayed', null, { maturityOptionsPage }); 
      await And('the user remains on the maturity options screen', null, { maturityOptionsPage }); 
    });

  });

  test('Partial balance amount does not accept letters', async ({ When, Then, And, maturityOptionsPage }) => { 
    await When('the user selects the maturity option "partial balance"', null, { maturityOptionsPage }); 
    await And('the user enters a maturity amount of "abc"', null, { maturityOptionsPage }); 
    await Then('the maturity amount field does not contain "abc"', null, { maturityOptionsPage }); 
  });

  test('Amount field is only enabled for the partial balance option', async ({ When, Then, maturityOptionsPage }) => { 
    await When('the user selects the maturity option "new account"', null, { maturityOptionsPage }); 
    await Then('the partial balance amount field is disabled', null, { maturityOptionsPage }); 
    await When('the user selects the maturity option "entire balance"', null, { maturityOptionsPage }); 
    await Then('the partial balance amount field is disabled', null, { maturityOptionsPage }); 
    await When('the user selects the maturity option "partial balance"', null, { maturityOptionsPage }); 
    await Then('the partial balance amount field is enabled', null, { maturityOptionsPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\maturityoptions.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then the maturity options screen shows the account number and available balance","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And all three maturity options are displayed","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"And the partial balance amount field is disabled","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":17,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"new account\"","stepMatchArguments":[{"group":{"start":37,"value":"\"new account\"","children":[{"start":38,"value":"new account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And the user clicks continue on maturity options","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then the \"Transfer all funds into a new account\" product list is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Transfer all funds into a new account\"","children":[{"start":5,"value":"Transfer all funds into a new account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When the user selects the first product","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then the maturity review screen shows the selected product with amount \"Full balance\"","stepMatchArguments":[{"group":{"start":66,"value":"\"Full balance\"","children":[{"start":67,"value":"Full balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"And the maturity option request is not submitted","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"When the user cancels the maturity option request","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then the maturity options screen is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":27,"pickleLine":27,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"entire balance\"","stepMatchArguments":[{"group":{"start":37,"value":"\"entire balance\"","children":[{"start":38,"value":"entire balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"And the user clicks continue on maturity options","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"Then the maturity review screen shows the nominated account with amount \"Full Balance\"","stepMatchArguments":[{"group":{"start":67,"value":"\"Full Balance\"","children":[{"start":68,"value":"Full Balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":31,"gherkinStepLine":31,"keywordType":"Outcome","textWithKeyword":"And the maturity option request is not submitted","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"When the user cancels the maturity option request","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":33,"keywordType":"Outcome","textWithKeyword":"Then the maturity options screen is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":36,"pickleLine":35,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"partial balance\"","stepMatchArguments":[{"group":{"start":37,"value":"\"partial balance\"","children":[{"start":38,"value":"partial balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"And the user enters a maturity amount of \"100\"","stepMatchArguments":[{"group":{"start":37,"value":"\"100\"","children":[{"start":38,"value":"100","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":39,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"And the user clicks continue on maturity options","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":39,"keywordType":"Outcome","textWithKeyword":"Then the \"Transfer remaining funds into a new account\" product list is displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"Transfer remaining funds into a new account\"","children":[{"start":5,"value":"Transfer remaining funds into a new account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":41,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"When the user selects the first product","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then the maturity review screen is displayed","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"And the maturity option request is not submitted","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":43,"keywordType":"Action","textWithKeyword":"When the user cancels the maturity option request","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"Then the maturity options screen is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":48,"pickleLine":46,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"new account\"","stepMatchArguments":[{"group":{"start":37,"value":"\"new account\"","children":[{"start":38,"value":"new account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":50,"gherkinStepLine":48,"keywordType":"Action","textWithKeyword":"And the user clicks continue on maturity options","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":49,"keywordType":"Action","textWithKeyword":"And the user clicks back to options","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"Then the maturity options screen is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":55,"pickleLine":52,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":53,"keywordType":"Action","textWithKeyword":"When the user clicks cancel on maturity options","stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":54,"keywordType":"Outcome","textWithKeyword":"Then the accounts list screen is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":60,"pickleLine":58,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":59,"keywordType":"Action","textWithKeyword":"When the user clicks continue on maturity options","stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":60,"keywordType":"Outcome","textWithKeyword":"Then the maturity option error \"Please confirm your option\" is displayed","stepMatchArguments":[{"group":{"start":26,"value":"\"Please confirm your option\"","children":[{"start":27,"value":"Please confirm your option","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":63,"gherkinStepLine":61,"keywordType":"Outcome","textWithKeyword":"And the user remains on the maturity options screen","stepMatchArguments":[]}]},
  {"pwTestLine":68,"pickleLine":72,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":69,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"partial balance\"","stepMatchArguments":[{"group":{"start":37,"value":"\"partial balance\"","children":[{"start":38,"value":"partial balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":70,"gherkinStepLine":65,"keywordType":"Action","textWithKeyword":"And the user enters a maturity amount of \"\"","stepMatchArguments":[{"group":{"start":37,"value":"\"\"","children":[{"start":38,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":71,"gherkinStepLine":66,"keywordType":"Action","textWithKeyword":"And the user clicks continue on maturity options","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":67,"keywordType":"Outcome","textWithKeyword":"Then the maturity amount error \"Please enter an amount\" is displayed","stepMatchArguments":[{"group":{"start":26,"value":"\"Please enter an amount\"","children":[{"start":27,"value":"Please enter an amount","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":73,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"And the user remains on the maturity options screen","stepMatchArguments":[]}]},
  {"pwTestLine":76,"pickleLine":73,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"partial balance\"","stepMatchArguments":[{"group":{"start":37,"value":"\"partial balance\"","children":[{"start":38,"value":"partial balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":78,"gherkinStepLine":65,"keywordType":"Action","textWithKeyword":"And the user enters a maturity amount of \"0\"","stepMatchArguments":[{"group":{"start":37,"value":"\"0\"","children":[{"start":38,"value":"0","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":79,"gherkinStepLine":66,"keywordType":"Action","textWithKeyword":"And the user clicks continue on maturity options","stepMatchArguments":[]},{"pwStepLine":80,"gherkinStepLine":67,"keywordType":"Outcome","textWithKeyword":"Then the maturity amount error \"Please enter an amount\" is displayed","stepMatchArguments":[{"group":{"start":26,"value":"\"Please enter an amount\"","children":[{"start":27,"value":"Please enter an amount","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":81,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"And the user remains on the maturity options screen","stepMatchArguments":[]}]},
  {"pwTestLine":84,"pickleLine":74,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":85,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"partial balance\"","stepMatchArguments":[{"group":{"start":37,"value":"\"partial balance\"","children":[{"start":38,"value":"partial balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":86,"gherkinStepLine":65,"keywordType":"Action","textWithKeyword":"And the user enters a maturity amount of \"OVER_BALANCE\"","stepMatchArguments":[{"group":{"start":37,"value":"\"OVER_BALANCE\"","children":[{"start":38,"value":"OVER_BALANCE","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":87,"gherkinStepLine":66,"keywordType":"Action","textWithKeyword":"And the user clicks continue on maturity options","stepMatchArguments":[]},{"pwStepLine":88,"gherkinStepLine":67,"keywordType":"Outcome","textWithKeyword":"Then the maturity amount error \"Please enter an amount less than your full balance\" is displayed","stepMatchArguments":[{"group":{"start":26,"value":"\"Please enter an amount less than your full balance\"","children":[{"start":27,"value":"Please enter an amount less than your full balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":89,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"And the user remains on the maturity options screen","stepMatchArguments":[]}]},
  {"pwTestLine":92,"pickleLine":75,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":93,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"partial balance\"","stepMatchArguments":[{"group":{"start":37,"value":"\"partial balance\"","children":[{"start":38,"value":"partial balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":94,"gherkinStepLine":65,"keywordType":"Action","textWithKeyword":"And the user enters a maturity amount of \"FULL_BALANCE\"","stepMatchArguments":[{"group":{"start":37,"value":"\"FULL_BALANCE\"","children":[{"start":38,"value":"FULL_BALANCE","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":95,"gherkinStepLine":66,"keywordType":"Action","textWithKeyword":"And the user clicks continue on maturity options","stepMatchArguments":[]},{"pwStepLine":96,"gherkinStepLine":67,"keywordType":"Outcome","textWithKeyword":"Then the maturity amount error \"Please select the second option to transfer your full balance into your nominated account\" is displayed","stepMatchArguments":[{"group":{"start":26,"value":"\"Please select the second option to transfer your full balance into your nominated account\"","children":[{"start":27,"value":"Please select the second option to transfer your full balance into your nominated account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":97,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"And the user remains on the maturity options screen","stepMatchArguments":[]}]},
  {"pwTestLine":102,"pickleLine":77,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":103,"gherkinStepLine":78,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"partial balance\"","stepMatchArguments":[{"group":{"start":37,"value":"\"partial balance\"","children":[{"start":38,"value":"partial balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":104,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"And the user enters a maturity amount of \"abc\"","stepMatchArguments":[{"group":{"start":37,"value":"\"abc\"","children":[{"start":38,"value":"abc","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":105,"gherkinStepLine":80,"keywordType":"Outcome","textWithKeyword":"Then the maturity amount field does not contain \"abc\"","stepMatchArguments":[{"group":{"start":43,"value":"\"abc\"","children":[{"start":44,"value":"abc","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":108,"pickleLine":82,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the maturity options screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"new account\"","stepMatchArguments":[{"group":{"start":37,"value":"\"new account\"","children":[{"start":38,"value":"new account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":110,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"Then the partial balance amount field is disabled","stepMatchArguments":[]},{"pwStepLine":111,"gherkinStepLine":85,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"entire balance\"","stepMatchArguments":[{"group":{"start":37,"value":"\"entire balance\"","children":[{"start":38,"value":"entire balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":112,"gherkinStepLine":86,"keywordType":"Outcome","textWithKeyword":"Then the partial balance amount field is disabled","stepMatchArguments":[]},{"pwStepLine":113,"gherkinStepLine":87,"keywordType":"Action","textWithKeyword":"When the user selects the maturity option \"partial balance\"","stepMatchArguments":[{"group":{"start":37,"value":"\"partial balance\"","children":[{"start":38,"value":"partial balance","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":114,"gherkinStepLine":88,"keywordType":"Outcome","textWithKeyword":"Then the partial balance amount field is enabled","stepMatchArguments":[]}]},
]; // bdd-data-end