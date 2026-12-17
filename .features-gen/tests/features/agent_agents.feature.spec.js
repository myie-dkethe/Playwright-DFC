// Generated from: tests\features\agent_agents.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Agent Portal - Agents and Admins', () => {

  test.beforeEach('Background', async ({ Given, agentLoginPage, agentPortalPage }, testInfo) => { if (testInfo.error) return;
    await Given('the agent is logged in to the agent portal', null, { agentLoginPage, agentPortalPage }); 
  });
  
  test('Agents list shows the total and each agent\'s details', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent opens "Agents / Admins"', null, { agentPortalPage }); 
    await Then('the agents list shows the total number of agents', null, { agentPortalPage }); 
    await And('each listed agent shows a username, date added, permissions and status', null, { agentPortalPage }); 
  });

  test('Filter agents by username', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent opens "Agents / Admins"', null, { agentPortalPage }); 
    await And('the agent filters agents by "testagent"', null, { agentPortalPage }); 
    await Then('only agents matching "testagent" are listed', null, { agentPortalPage }); 
  });

  test('Search for an agent from the home page', { tag: ['@agent'] }, async ({ When, Then, agentPortalPage }) => { 
    await When('the agent searches for agent "testagent"', null, { agentPortalPage }); 
    await Then('only agents matching "testagent" are listed', null, { agentPortalPage }); 
  });

  test('Export agents to CSV', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent opens "Agents / Admins"', null, { agentPortalPage }); 
    await And('the agent exports the agents to CSV', null, { agentPortalPage }); 
    await Then('a CSV file of agents is downloaded', null, { agentPortalPage }); 
  });

  test('New Agent form fields', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent opens "Agents / Admins"', null, { agentPortalPage }); 
    await And('the agent opens the New Agent form', null, { agentPortalPage }); 
    await Then('the New Agent form shows username, first name, last name, email, password and confirm password', null, { agentPortalPage }); 
  });

  test('Cancel the New Agent form', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent opens "Agents / Admins"', null, { agentPortalPage }); 
    await And('the agent opens the New Agent form', null, { agentPortalPage }); 
    await And('the agent cancels the New Agent form', null, { agentPortalPage }); 
    await Then('the New Agent form is closed', null, { agentPortalPage }); 
    await And('the total number of agents is unchanged', null, { agentPortalPage }); 
  });

  test('New Agent form with no details', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent opens "Agents / Admins"', null, { agentPortalPage }); 
    await And('the agent opens the New Agent form', null, { agentPortalPage }); 
    await And('the agent continues the New Agent form without entering any details', null, { agentPortalPage }); 
    await Then('the New Agent form shows "This field is required" for all 6 fields', null, { agentPortalPage }); 
    await And('the New Agent form is still open', null, { agentPortalPage }); 
  });

  test('Filter agents with no matches', { tag: ['@agent'] }, async ({ When, Then, And, agentPortalPage }) => { 
    await When('the agent opens "Agents / Admins"', null, { agentPortalPage }); 
    await And('the agent filters agents by "nosuchagent_zz"', null, { agentPortalPage }); 
    await Then('no agents are listed', null, { agentPortalPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\agent_agents.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":12,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When the agent opens \"Agents / Admins\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Agents / Admins\"","children":[{"start":17,"value":"Agents / Admins","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the agents list shows the total number of agents","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"And each listed agent shows a username, date added, permissions and status","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":17,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When the agent opens \"Agents / Admins\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Agents / Admins\"","children":[{"start":17,"value":"Agents / Admins","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And the agent filters agents by \"testagent\"","stepMatchArguments":[{"group":{"start":28,"value":"\"testagent\"","children":[{"start":29,"value":"testagent","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then only agents matching \"testagent\" are listed","stepMatchArguments":[{"group":{"start":21,"value":"\"testagent\"","children":[{"start":22,"value":"testagent","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":22,"pickleLine":22,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When the agent searches for agent \"testagent\"","stepMatchArguments":[{"group":{"start":29,"value":"\"testagent\"","children":[{"start":30,"value":"testagent","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then only agents matching \"testagent\" are listed","stepMatchArguments":[{"group":{"start":21,"value":"\"testagent\"","children":[{"start":22,"value":"testagent","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":27,"pickleLine":26,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When the agent opens \"Agents / Admins\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Agents / Admins\"","children":[{"start":17,"value":"Agents / Admins","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"And the agent exports the agents to CSV","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then a CSV file of agents is downloaded","stepMatchArguments":[]}]},
  {"pwTestLine":33,"pickleLine":31,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"When the agent opens \"Agents / Admins\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Agents / Admins\"","children":[{"start":17,"value":"Agents / Admins","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"And the agent opens the New Agent form","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then the New Agent form shows username, first name, last name, email, password and confirm password","stepMatchArguments":[]}]},
  {"pwTestLine":39,"pickleLine":36,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"When the agent opens \"Agents / Admins\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Agents / Admins\"","children":[{"start":17,"value":"Agents / Admins","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":41,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"And the agent opens the New Agent form","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"And the agent cancels the New Agent form","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then the New Agent form is closed","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"And the total number of agents is unchanged","stepMatchArguments":[]}]},
  {"pwTestLine":47,"pickleLine":45,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"When the agent opens \"Agents / Admins\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Agents / Admins\"","children":[{"start":17,"value":"Agents / Admins","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":49,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"And the agent opens the New Agent form","stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":48,"keywordType":"Action","textWithKeyword":"And the agent continues the New Agent form without entering any details","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Then the New Agent form shows \"This field is required\" for all 6 fields","stepMatchArguments":[{"group":{"start":25,"value":"\"This field is required\"","children":[{"start":26,"value":"This field is required","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":58,"value":"6","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":52,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"And the New Agent form is still open","stepMatchArguments":[]}]},
  {"pwTestLine":55,"pickleLine":52,"tags":["@agent"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the agent is logged in to the agent portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":53,"keywordType":"Action","textWithKeyword":"When the agent opens \"Agents / Admins\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Agents / Admins\"","children":[{"start":17,"value":"Agents / Admins","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":57,"gherkinStepLine":54,"keywordType":"Action","textWithKeyword":"And the agent filters agents by \"nosuchagent_zz\"","stepMatchArguments":[{"group":{"start":28,"value":"\"nosuchagent_zz\"","children":[{"start":29,"value":"nosuchagent_zz","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":58,"gherkinStepLine":55,"keywordType":"Outcome","textWithKeyword":"Then no agents are listed","stepMatchArguments":[]}]},
]; // bdd-data-end