
import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';
import { loginUser } from "./signin.steps";


const { Before, Given, When, Then, After } = createBdd(test);

// Picks the first open (non-closed) account in the "Related account" dropdown, unless one is already selected.
async function selectFirstOpenAccount(messagePage) {
  const select = messagePage.relatedAccount;
  await select.waitFor({ state: 'visible' });
  if (await select.inputValue()) return;
  const options = await select.locator('option').evaluateAll(opts =>
    opts.map(o => ({ value: o.value, text: o.textContent.trim() })));
  const open = options.find(o => o.value && !/closed account/i.test(o.text));
  if (!open) throw new Error('No open account available in the Related account dropdown');
  await select.selectOption(open.value);
}

async function sendNewMessage(messagePage) {
  await messagePage.sendNewMessageBtn.click();
  await selectFirstOpenAccount(messagePage);
  await messagePage.subject.selectOption('Payment query');
  await messagePage.message.fill("This is a test message");
  await messagePage.sendMessageBtn.click();
}


Given('the user is on messages screen',  async ({signInPage,messagePage}) => {
  await loginUser(signInPage);
 await messagePage.messagesMenu.click();
 // await expect(messagePage.sendNewMessageBtn).toBeVisible();
});

When('the user creates a new message and sends', async ({messagePage}) => {
    await sendNewMessage(messagePage);
});

When('the user sends message', async ({messagePage}) => {
    //await messagePage.sendNewMessageBtn.click();
    await selectFirstOpenAccount(messagePage);
    await messagePage.subject.selectOption('Payment query');
    await messagePage.message.fill("This is a test message");
    await messagePage.sendMessageBtn.click();
});

When('the user sends secure message', async ({messagePage}) => {
       await messagePage.message.fill("This is a test message");
    await messagePage.sendMessageBtn.click();
});

Then('message sent successfully screen should be displayed', async ({messagePage}) => {

    await expect(messagePage.returntomessagesBtn).toBeVisible();
   
  });

  Then('messages screen should be displayed', async ({messagePage}) => {

    await expect(messagePage.sendNewMessageBtn).toBeVisible();
   
  });
  When('the user does not complete all of the mandatory fields for send new message', async ({messagePage}) => {
    await messagePage.sendNewMessageBtn.click();
     await messagePage.sendMessageBtn.click();
});

Then('mandatory fields missing error message is displayed for send new message', async ({messagePage}) => {
    await expect(messagePage.accounterror).toContainText('Please select an account');
  await expect(messagePage.subjecterror).toContainText('Please select a subject');
  await expect(messagePage.messageerror).toContainText('You have not reached the minimum amount of text in your message');
});

When('the user clicks on the message', async ({messagePage}) => {
  // If the inbox is empty, create a message first so there is a thread to open.
  const hasThread = await messagePage.messageThread1.waitFor({ state: 'visible', timeout: 10000 })
    .then(() => true, () => false);
  if (!hasThread) {
    await sendNewMessage(messagePage);
    await messagePage.returntomessagesBtn.click();
  }
  await messagePage.messageThread1.click();
});

When('user clicks on reply', async ({messagePage}) => {
  await messagePage.replyBtn.click();
});

When('the user clicks on return to messages', async ({messagePage}) => {
  await messagePage.returntomessagesBtn.click();
});
When('the user clicks on cancel on message details screen', async ({messagePage}) => {
  await messagePage.returntomessagesfrommessagedetailsBtn.click();
});



When('the user clicks on cancel for reply message', async ({messagePage}) => {
   await messagePage.message.fill("This is a reply message");
  await messagePage.returntomessagesfromreplyBtn.click();
});

Then('message details screen should be displayed', async ({messagePage}) => {
    await expect(messagePage.returntomessagesfrommessagedetailsBtn).toBeVisible();
});

When('user replies to the message', async ({messagePage}) => {
   await messagePage.replysubmitBtn.click();
  await expect(messagePage.messageerror).toContainText('You have not reached the minimum amount of text in your message');
  await messagePage.message.fill("This is a reply message");
  await messagePage.replysubmitBtn.click();
  await messagePage.returntomessagesfromreplyBtn.click();
});