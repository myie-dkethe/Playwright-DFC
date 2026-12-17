// Generated from: tests\features\agent_customersearch.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Agent Portal - Customer Search and Details', () => {

  test.beforeEach('Background', async ({ Given, agentLoginPage, agentPortalPage }, testInfo) => { if (testInfo.error) return;
    await Given('the agent is logged in to the agent portal', null, { agentLoginPage, agentPortalPage }); 
  });
  
  test('Find a customer by client ID', { tag: ['@agent'] }, async ({ When, Then, And, agentCustomerPage, agentPortalPage }) => { 
    await When('the agent searches for customer "297331334"', null, { agentPortalPage }); 
    await Then('the customer details page is displayed', null, { agentCustomerPage }); 
    await And('the customer\'s status, postcode, phone number and email are displayed', null, { agentCustomerPage }); 
  });

  test('Customer activity is listed with an event count', { tag: ['@agent'] }, async ({ When, Then, And, agentCustomerPage, agentPortalPage }) => { 
    await When('the agent searches for customer "297331334"', null, { agentPortalPage }); 
    await Then('the customer activity tab lists events', null, { agentCustomerPage }); 
    await And('the event count matches the events shown or the page size', null, { agentCustomerPage }); 
  });

  test('Filter customer activity by keyword', { tag: ['@agent'] }, async ({ When, Then, And, agentCustomerPage, agentPortalPage }) => { 
    await When('the agent searches for customer "297331334"', null, { agentPortalPage }); 
    await And('the agent filters customer activity by "Sent message"', null, { agentCustomerPage }); 
    await Then('every customer event shown contains "Sent message"', null, { agentCustomerPage }); 
    await When('the agent resets the customer activity filter', null, { agentCustomerPage }); 
    await Then('the customer event count is back to the unfiltered total', null, { agentCustomerPage }); 
  });

  test('Page through customer activity', { tag: ['@agent', '@known-defect'] }, async ({ When, Then, And, agentCustomerPage, agentPortalPage }) => { 
    await When('the agent searches for customer "297331334"', null, { agentPortalPage }); 
    await And('the agent goes to the next page of customer activity', null, { agentCustomerPage }); 
    await Then('a different page of customer events is shown', null, { agentCustomerPage }); 
  });

  test('Customer devices tab', { tag: ['@agent'] }, async ({ When, Then, And, agentCustomerPage, agentPortalPage }) => { 
    await When('the agent searches for customer "297331334"', null, { agentPortalPage }); 
    await And('the agent opens the customer "Devices" tab', null, { agentCustomerPage }); 
    await Then('the customer devices are listed or "There are no devices registered" is shown', null, { agentCustomerPage }); 
  });

  test('Customer messages tab', { tag: ['@agent'] }, async ({ When, Then, And, agentCustomerPage, agentPortalPage }) => { 
    await When('the agent searches for customer "297331334"', null, { agentPortalPage }); 
    await And('the agent opens the customer "Messages" tab', null, { agentCustomerPage }); 
    await Then('the customer\'s conversations are listed with reference, subject and account', null, { agentCustomerPage }); 
    await And('the send new message button is available', null, { agentCustomerPage }); 
  });

  test('Search without a client ID', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent searches for customer ""', null, { agentPortalPage }); 
    await Then('the agent portal message "Please enter a client ID" is displayed', null, { agentPortalPage }); 
    await And('the agent portal home page is displayed', null, { agentPortalPage }); 
  });

  test.describe('Search for a client ID that can\'t be found - <case>', () => {

    test('Search for a client ID that can\'t be found - unknown ID', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
      await When('the agent searches for customer "999999999"', null, { agentPortalPage }); 
      await Then('the agent portal message "An error occured searching for the customer" is displayed', null, { agentPortalPage }); 
      await And('the agent portal home page is displayed', null, { agentPortalPage }); 
    });

    test('Search for a client ID that can\'t be found - letters', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
      await When('the agent searches for customer "abc"', null, { agentPortalPage }); 
      await Then('the agent portal message "An error occured searching for the customer" is displayed', null, { agentPortalPage }); 
      await And('the agent portal home page is displayed', null, { agentPortalPage }); 
    });

  });

  test('Keyword filter with no matches', { tag: ['@agent'] }, async ({ When, Then, And, agentCustomerPage, agentPortalPage }) => { 
    await When('the agent searches for customer "297331334"', null, { agentPortalPage }); 
    await And('the agent filters customer activity by "zzzz-no-such-event"', null, { agentCustomerPage }); 
    await Then('no customer events are shown', null, { agentCustomerPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\agent_customersearch.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":13,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"297331334\"","stepMatchArguments":[{"group":{"start":32,"value":"\"297331334\"","children":[{"start":33,"value":"297331334","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then the customer details page is displayed","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And the customer's status, postcode, phone number and email are displayed","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":18,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"297331334\"","stepMatchArguments":[{"group":{"start":32,"value":"\"297331334\"","children":[{"start":33,"value":"297331334","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then the customer activity tab lists events","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"And the event count matches the events shown or the page size","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":23,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"297331334\"","stepMatchArguments":[{"group":{"start":32,"value":"\"297331334\"","children":[{"start":33,"value":"297331334","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"And the agent filters customer activity by \"Sent message\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Sent message\"","children":[{"start":40,"value":"Sent message","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then every customer event shown contains \"Sent message\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Sent message\"","children":[{"start":37,"value":"Sent message","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When the agent resets the customer activity filter","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then the customer event count is back to the unfiltered total","stepMatchArguments":[]}]},
  {"pwTestLine":30,"pickleLine":32,"tags":["@agent","@known-defect"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"297331334\"","stepMatchArguments":[{"group":{"start":32,"value":"\"297331334\"","children":[{"start":33,"value":"297331334","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"And the agent goes to the next page of customer activity","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"Then a different page of customer events is shown","stepMatchArguments":[]}]},
  {"pwTestLine":36,"pickleLine":37,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"297331334\"","stepMatchArguments":[{"group":{"start":32,"value":"\"297331334\"","children":[{"start":33,"value":"297331334","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"And the agent opens the customer \"Devices\" tab","stepMatchArguments":[{"group":{"start":29,"value":"\"Devices\"","children":[{"start":30,"value":"Devices","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":39,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then the customer devices are listed or \"There are no devices registered\" is shown","stepMatchArguments":[{"group":{"start":35,"value":"\"There are no devices registered\"","children":[{"start":36,"value":"There are no devices registered","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":42,"pickleLine":42,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":43,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"297331334\"","stepMatchArguments":[{"group":{"start":32,"value":"\"297331334\"","children":[{"start":33,"value":"297331334","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":44,"keywordType":"Action","textWithKeyword":"And the agent opens the customer \"Messages\" tab","stepMatchArguments":[{"group":{"start":29,"value":"\"Messages\"","children":[{"start":30,"value":"Messages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":45,"gherkinStepLine":45,"keywordType":"Outcome","textWithKeyword":"Then the customer's conversations are listed with reference, subject and account","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":46,"keywordType":"Outcome","textWithKeyword":"And the send new message button is available","stepMatchArguments":[]}]},
  {"pwTestLine":49,"pickleLine":50,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"\"","stepMatchArguments":[{"group":{"start":32,"value":"\"\"","children":[{"start":33,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":51,"gherkinStepLine":52,"keywordType":"Outcome","textWithKeyword":"Then the agent portal message \"Please enter a client ID\" is displayed","stepMatchArguments":[{"group":{"start":25,"value":"\"Please enter a client ID\"","children":[{"start":26,"value":"Please enter a client ID","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":52,"gherkinStepLine":53,"keywordType":"Outcome","textWithKeyword":"And the agent portal home page is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":57,"pickleLine":62,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":56,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"999999999\"","stepMatchArguments":[{"group":{"start":32,"value":"\"999999999\"","children":[{"start":33,"value":"999999999","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":59,"gherkinStepLine":57,"keywordType":"Outcome","textWithKeyword":"Then the agent portal message \"An error occured searching for the customer\" is displayed","stepMatchArguments":[{"group":{"start":25,"value":"\"An error occured searching for the customer\"","children":[{"start":26,"value":"An error occured searching for the customer","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":60,"gherkinStepLine":58,"keywordType":"Outcome","textWithKeyword":"And the agent portal home page is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":63,"pickleLine":63,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":56,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"abc\"","stepMatchArguments":[{"group":{"start":32,"value":"\"abc\"","children":[{"start":33,"value":"abc","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":65,"gherkinStepLine":57,"keywordType":"Outcome","textWithKeyword":"Then the agent portal message \"An error occured searching for the customer\" is displayed","stepMatchArguments":[{"group":{"start":25,"value":"\"An error occured searching for the customer\"","children":[{"start":26,"value":"An error occured searching for the customer","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":66,"gherkinStepLine":58,"keywordType":"Outcome","textWithKeyword":"And the agent portal home page is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":71,"pickleLine":65,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":66,"keywordType":"Action","textWithKeyword":"When the agent searches for customer \"297331334\"","stepMatchArguments":[{"group":{"start":32,"value":"\"297331334\"","children":[{"start":33,"value":"297331334","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":73,"gherkinStepLine":67,"keywordType":"Action","textWithKeyword":"And the agent filters customer activity by \"zzzz-no-such-event\"","stepMatchArguments":[{"group":{"start":39,"value":"\"zzzz-no-such-event\"","children":[{"start":40,"value":"zzzz-no-such-event","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":74,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"Then no customer events are shown","stepMatchArguments":[]}]},
]; // bdd-data-end