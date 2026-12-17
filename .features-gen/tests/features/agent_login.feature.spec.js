// Generated from: tests\features\agent_login.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Agent Portal - Login and Logout', () => {

  test('Agent signs in', { tag: ['@agent'] }, async ({ Given, When, Then, And, agentLoginPage, agentPortalPage }) => { 
    await Given('the agent is on the agent portal login page', null, { agentLoginPage }); 
    await When('the agent signs in with valid credentials', null, { agentLoginPage }); 
    await Then('the agent portal home page is displayed', null, { agentPortalPage }); 
    await And('the agent is shown as logged in', null, { agentPortalPage }); 
  });

  test('Agent logs out', { tag: ['@agent'] }, async ({ Given, When, Then, agentLoginPage, agentPortalPage }) => { 
    await Given('the agent is logged in to the agent portal', null, { agentLoginPage, agentPortalPage }); 
    await When('the agent logs out', null, { agentPortalPage }); 
    await Then('the agent login page shows "You have logged out successfully"', null, { agentLoginPage }); 
  });

  test('Show password reveals the typed password', { tag: ['@agent'] }, async ({ Given, When, Then, And, agentLoginPage }) => { 
    await Given('the agent is on the agent portal login page', null, { agentLoginPage }); 
    await When('the agent types "Secret123!" in the password field', null, { agentLoginPage }); 
    await And('the agent clicks show password', null, { agentLoginPage }); 
    await Then('the password field shows the typed password', null, { agentLoginPage }); 
  });

  test('Switch to Manager link points to the manager environment', { tag: ['@agent'] }, async ({ Given, When, Then, agentLoginPage, agentPortalPage }) => { 
    await Given('the agent is logged in to the agent portal', null, { agentLoginPage, agentPortalPage }); 
    await When('the agent opens the user menu', null, { agentPortalPage }); 
    await Then('the switch to manager link points to "https://manager.qa-dfcapital.com"', null, { agentPortalPage }); 
  });

  test('Sign in without a username or password', { tag: ['@agent'] }, async ({ Given, When, Then, And, agentLoginPage }) => { 
    await Given('the agent is on the agent portal login page', null, { agentLoginPage }); 
    await When('the agent signs in with username "" and password ""', null, { agentLoginPage }); 
    await Then('the agent login error "The username field is required." is displayed', null, { agentLoginPage }); 
    await And('the agent login error "The Password field is required." is displayed', null, { agentLoginPage }); 
  });

  test('Sign in with an unknown username', { tag: ['@agent'] }, async ({ Given, When, Then, And, agentLoginPage, agentPortalPage }) => { 
    await Given('the agent is on the agent portal login page', null, { agentLoginPage }); 
    await When('the agent signs in with username "nosuchagent9999" and password "WrongPass1!"', null, { agentLoginPage }); 
    await Then('the agent portal message "Username/Password combination not found" is displayed', null, { agentPortalPage }); 
    await And('the agent login page is displayed', null, { agentLoginPage }); 
  });

  test('Logged-out agent cannot open the portal', { tag: ['@agent'] }, async ({ Given, When, Then, And, agentLoginPage, agentPortalPage, page }) => { 
    await Given('the agent is logged in to the agent portal', null, { agentLoginPage, agentPortalPage }); 
    await When('the agent logs out', null, { agentPortalPage }); 
    await And('the agent opens the agent portal home page directly', null, { page }); 
    await Then('the agent login page is displayed', null, { agentLoginPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\agent_login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":10,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the agent is on the agent portal login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When the agent signs in with valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then the agent portal home page is displayed","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And the agent is shown as logged in","stepMatchArguments":[]}]},
  {"pwTestLine":13,"pickleLine":16,"tags":["@agent"],"steps":[{"pwStepLine":14,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When the agent logs out","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then the agent login page shows \"You have logged out successfully\"","stepMatchArguments":[{"group":{"start":27,"value":"\"You have logged out successfully\"","children":[{"start":28,"value":"You have logged out successfully","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":19,"pickleLine":21,"tags":["@agent"],"steps":[{"pwStepLine":20,"gherkinStepLine":22,"keywordType":"Context","textWithKeyword":"Given the agent is on the agent portal login page","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When the agent types \"Secret123!\" in the password field","stepMatchArguments":[{"group":{"start":16,"value":"\"Secret123!\"","children":[{"start":17,"value":"Secret123!","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"And the agent clicks show password","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then the password field shows the typed password","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":27,"tags":["@agent"],"steps":[{"pwStepLine":27,"gherkinStepLine":28,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"When the agent opens the user menu","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"Then the switch to manager link points to \"https://manager.qa-dfcapital.com\"","stepMatchArguments":[{"group":{"start":37,"value":"\"https://manager.qa-dfcapital.com\"","children":[{"start":38,"value":"https://manager.qa-dfcapital.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":32,"pickleLine":34,"tags":["@agent"],"steps":[{"pwStepLine":33,"gherkinStepLine":35,"keywordType":"Context","textWithKeyword":"Given the agent is on the agent portal login page","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When the agent signs in with username \"\" and password \"\"","stepMatchArguments":[{"group":{"start":33,"value":"\"\"","children":[{"start":34,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":49,"value":"\"\"","children":[{"start":50,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then the agent login error \"The username field is required.\" is displayed","stepMatchArguments":[{"group":{"start":22,"value":"\"The username field is required.\"","children":[{"start":23,"value":"The username field is required.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"And the agent login error \"The Password field is required.\" is displayed","stepMatchArguments":[{"group":{"start":22,"value":"\"The Password field is required.\"","children":[{"start":23,"value":"The Password field is required.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":39,"pickleLine":40,"tags":["@agent"],"steps":[{"pwStepLine":40,"gherkinStepLine":41,"keywordType":"Context","textWithKeyword":"Given the agent is on the agent portal login page","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"When the agent signs in with username \"nosuchagent9999\" and password \"WrongPass1!\"","stepMatchArguments":[{"group":{"start":33,"value":"\"nosuchagent9999\"","children":[{"start":34,"value":"nosuchagent9999","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":64,"value":"\"WrongPass1!\"","children":[{"start":65,"value":"WrongPass1!","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":42,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then the agent portal message \"Username/Password combination not found\" is displayed","stepMatchArguments":[{"group":{"start":25,"value":"\"Username/Password combination not found\"","children":[{"start":26,"value":"Username/Password combination not found","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":43,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"And the agent login page is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":46,"pickleLine":46,"tags":["@agent"],"steps":[{"pwStepLine":47,"gherkinStepLine":47,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":48,"keywordType":"Action","textWithKeyword":"When the agent logs out","stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":49,"keywordType":"Action","textWithKeyword":"And the agent opens the agent portal home page directly","stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"Then the agent login page is displayed","stepMatchArguments":[]}]},
]; // bdd-data-end