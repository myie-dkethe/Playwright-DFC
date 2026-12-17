// Generated from: tests\features\signin.feature
import { test } from "../../../tests/fixture/fixtures.js";

test.describe('Login', () => {

  test('User can sign in', async ({ Given, When, Then, And, signInPage }) => { 
    await Given('I open the homepage', null, { signInPage }); 
    await When('I sign in as "user1"', null, { signInPage }); 
    await And('I enter pin for "user1"', null, { signInPage }); 
    await Then('accounts home screen should be displayed', null, { signInPage }); 
  });

  test('Continue without a username or password', async ({ Given, When, Then, And, page, signInPage }) => { 
    await Given('the user is on the sign in page', null, { signInPage }); 
    await When('the user signs in with username "" and password ""', null, { signInPage }); 
    await Then('the sign in error "Please enter a username" is displayed for "username"', null, { page }); 
    await And('the sign in error "Please enter a password" is displayed for "password"', null, { page }); 
  });

  test('Continue without a password', async ({ Given, When, Then, page, signInPage }) => { 
    await Given('the user is on the sign in page', null, { signInPage }); 
    await When('the user signs in with username "Nosuchuser9999" and password ""', null, { signInPage }); 
    await Then('the sign in error "Please enter a password" is displayed for "password"', null, { page }); 
  });

  test('Username in an invalid format', async ({ Given, When, Then, page, signInPage }) => { 
    await Given('the user is on the sign in page', null, { signInPage }); 
    await When('the user signs in with username "no_such_user!" and password "WrongPass1!"', null, { signInPage }); 
    await Then('the sign in error "Please enter a valid username" is displayed for "username"', null, { page }); 
  });

  test('Unknown username and password combination', async ({ Given, When, Then, And, page, signInPage }) => { 
    await Given('the user is on the sign in page', null, { signInPage }); 
    await When('the user signs in with username "Nosuchuser9999" and password "WrongPass1!"', null, { signInPage }); 
    await Then('the message "Unknown Username/Password combination." is displayed', null, { page }); 
    await And('the sign in page is displayed', null, { page }); 
  });

  test('Cancel on the sign in page goes to the DF Capital savings website', async ({ Given, When, Then, page, signInPage }) => { 
    await Given('the user is on the sign in page', null, { signInPage }); 
    await When('the user clicks cancel on the sign in page', null, { page }); 
    await Then('the DF Capital savings website is displayed', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\signin.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I open the homepage","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When I sign in as \"user1\"","stepMatchArguments":[{"group":{"start":13,"value":"\"user1\"","children":[{"start":14,"value":"user1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And I enter pin for \"user1\"","stepMatchArguments":[{"group":{"start":16,"value":"\"user1\"","children":[{"start":17,"value":"user1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then accounts home screen should be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":13,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":14,"gherkinStepLine":13,"keywordType":"Context","textWithKeyword":"Given the user is on the sign in page","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When the user signs in with username \"\" and password \"\"","stepMatchArguments":[{"group":{"start":32,"value":"\"\"","children":[{"start":33,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":48,"value":"\"\"","children":[{"start":49,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then the sign in error \"Please enter a username\" is displayed for \"username\"","stepMatchArguments":[{"group":{"start":18,"value":"\"Please enter a username\"","children":[{"start":19,"value":"Please enter a username","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":61,"value":"\"username\"","children":[{"start":62,"value":"username","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And the sign in error \"Please enter a password\" is displayed for \"password\"","stepMatchArguments":[{"group":{"start":18,"value":"\"Please enter a password\"","children":[{"start":19,"value":"Please enter a password","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":61,"value":"\"password\"","children":[{"start":62,"value":"password","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":18,"tags":[],"steps":[{"pwStepLine":21,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"Given the user is on the sign in page","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When the user signs in with username \"Nosuchuser9999\" and password \"\"","stepMatchArguments":[{"group":{"start":32,"value":"\"Nosuchuser9999\"","children":[{"start":33,"value":"Nosuchuser9999","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":62,"value":"\"\"","children":[{"start":63,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Then the sign in error \"Please enter a password\" is displayed for \"password\"","stepMatchArguments":[{"group":{"start":18,"value":"\"Please enter a password\"","children":[{"start":19,"value":"Please enter a password","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":61,"value":"\"password\"","children":[{"start":62,"value":"password","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":26,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":27,"gherkinStepLine":24,"keywordType":"Context","textWithKeyword":"Given the user is on the sign in page","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When the user signs in with username \"no_such_user!\" and password \"WrongPass1!\"","stepMatchArguments":[{"group":{"start":32,"value":"\"no_such_user!\"","children":[{"start":33,"value":"no_such_user!","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":61,"value":"\"WrongPass1!\"","children":[{"start":62,"value":"WrongPass1!","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then the sign in error \"Please enter a valid username\" is displayed for \"username\"","stepMatchArguments":[{"group":{"start":18,"value":"\"Please enter a valid username\"","children":[{"start":19,"value":"Please enter a valid username","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":67,"value":"\"username\"","children":[{"start":68,"value":"username","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":32,"pickleLine":28,"tags":[],"steps":[{"pwStepLine":33,"gherkinStepLine":29,"keywordType":"Context","textWithKeyword":"Given the user is on the sign in page","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":30,"keywordType":"Action","textWithKeyword":"When the user signs in with username \"Nosuchuser9999\" and password \"WrongPass1!\"","stepMatchArguments":[{"group":{"start":32,"value":"\"Nosuchuser9999\"","children":[{"start":33,"value":"Nosuchuser9999","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":62,"value":"\"WrongPass1!\"","children":[{"start":63,"value":"WrongPass1!","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":31,"keywordType":"Outcome","textWithKeyword":"Then the message \"Unknown Username/Password combination.\" is displayed","stepMatchArguments":[{"group":{"start":12,"value":"\"Unknown Username/Password combination.\"","children":[{"start":13,"value":"Unknown Username/Password combination.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":32,"keywordType":"Outcome","textWithKeyword":"And the sign in page is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":39,"pickleLine":34,"tags":[],"steps":[{"pwStepLine":40,"gherkinStepLine":35,"keywordType":"Context","textWithKeyword":"Given the user is on the sign in page","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When the user clicks cancel on the sign in page","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then the DF Capital savings website is displayed","stepMatchArguments":[]}]},
]; // bdd-data-end