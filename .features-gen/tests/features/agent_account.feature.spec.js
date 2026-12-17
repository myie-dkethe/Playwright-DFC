// Generated from: tests\features\agent_account.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Agent Portal - Your Account and Messaging', () => {

  test.beforeEach('Background', async ({ Given, agentLoginPage, agentPortalPage }, testInfo) => { if (testInfo.error) return;
    await Given('the agent is logged in to the agent portal', null, { agentLoginPage, agentPortalPage }); 
  });
  
  test('Your account shows the agent\'s details', { tag: ['@agent'] }, async ({ When, Then, agentPortalPage, page }) => { 
    await When('the agent opens "Your account"', null, { agentPortalPage }); 
    await Then('the agent account shows the username, email, last login and status', null, { page }); 
  });

  test('Your account activity', { tag: ['@agent'] }, async ({ When, Then, agentPortalPage }) => { 
    await When('the agent opens "Your account"', null, { agentPortalPage }); 
    await Then('the agent account activity lists events with a total count', null, { agentPortalPage }); 
  });

  test('Your account permissions', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage, page }) => { 
    await When('the agent opens "Your account"', null, { agentPortalPage }); 
    await And('the agent opens the "Permissions" tab on their account', null, { page }); 
    await Then('the agent permissions include "System Administration", "Customer Support" and "Customer Messaging"', null, { page }); 
  });

  test('Edit details dialog is pre-filled and can be cancelled', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent opens "Your account"', null, { agentPortalPage }); 
    await And('the agent opens edit details', null, { agentPortalPage }); 
    await Then('the edit details dialog shows the agent\'s username and email', null, { agentPortalPage }); 
    await When('the agent cancels edit details', null, { agentPortalPage }); 
    await Then('the edit details dialog is closed', null, { agentPortalPage }); 
  });

  test('Change password dialog can be cancelled', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent opens "Your account"', null, { agentPortalPage }); 
    await And('the agent opens change password', null, { agentPortalPage }); 
    await Then('the change password dialog asks for the current, new and confirm passwords', null, { agentPortalPage }); 
    await When('the agent cancels change password', null, { agentPortalPage }); 
    await Then('the change password dialog is closed', null, { agentPortalPage }); 
  });

  test('Messaging - My messages and All messages', { tag: ['@agent'] }, async ({ When, Then, agentPortalPage }) => { 
    await When('the agent opens "Messaging"', null, { agentPortalPage }); 
    await Then('the "My messages" and "All messages" tabs are displayed', null, { agentPortalPage }); 
    await When('the agent opens the All messages tab', null, { agentPortalPage }); 
    await Then('customer conversations are listed with reference, subject, account and date', null, { agentPortalPage }); 
  });

  test('Home page shows the agent\'s messages section', { tag: ['@agent'] }, async ({ Then, And, agentPortalPage }) => { 
    await Then('the agent portal home page is displayed', null, { agentPortalPage }); 
    await And('the home page messages section is displayed', null, { agentPortalPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\agent_account.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":12,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When the agent opens \"Your account\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Your account\"","children":[{"start":17,"value":"Your account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the agent account shows the username, email, last login and status","stepMatchArguments":[]}]},
  {"pwTestLine":15,"pickleLine":16,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When the agent opens \"Your account\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Your account\"","children":[{"start":17,"value":"Your account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then the agent account activity lists events with a total count","stepMatchArguments":[]}]},
  {"pwTestLine":20,"pickleLine":20,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When the agent opens \"Your account\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Your account\"","children":[{"start":17,"value":"Your account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"And the agent opens the \"Permissions\" tab on their account","stepMatchArguments":[{"group":{"start":20,"value":"\"Permissions\"","children":[{"start":21,"value":"Permissions","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then the agent permissions include \"System Administration\", \"Customer Support\" and \"Customer Messaging\"","stepMatchArguments":[{"group":{"start":30,"value":"\"System Administration\"","children":[{"start":31,"value":"System Administration","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":55,"value":"\"Customer Support\"","children":[{"start":56,"value":"Customer Support","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":78,"value":"\"Customer Messaging\"","children":[{"start":79,"value":"Customer Messaging","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":26,"pickleLine":25,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When the agent opens \"Your account\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Your account\"","children":[{"start":17,"value":"Your account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"And the agent opens edit details","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then the edit details dialog shows the agent's username and email","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"When the agent cancels edit details","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"Then the edit details dialog is closed","stepMatchArguments":[]}]},
  {"pwTestLine":34,"pickleLine":32,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"When the agent opens \"Your account\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Your account\"","children":[{"start":17,"value":"Your account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"And the agent opens change password","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"Then the change password dialog asks for the current, new and confirm passwords","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When the agent cancels change password","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then the change password dialog is closed","stepMatchArguments":[]}]},
  {"pwTestLine":42,"pickleLine":39,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"When the agent opens \"Messaging\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Messaging\"","children":[{"start":17,"value":"Messaging","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then the \"My messages\" and \"All messages\" tabs are displayed","stepMatchArguments":[{"group":{"start":4,"value":"\"My messages\"","children":[{"start":5,"value":"My messages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":22,"value":"\"All messages\"","children":[{"start":23,"value":"All messages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":45,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"When the agent opens the All messages tab","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then customer conversations are listed with reference, subject, account and date","stepMatchArguments":[]}]},
  {"pwTestLine":49,"pickleLine":45,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":46,"keywordType":"Outcome","textWithKeyword":"Then the agent portal home page is displayed","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"And the home page messages section is displayed","stepMatchArguments":[]}]},
]; // bdd-data-end