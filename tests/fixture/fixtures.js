import { test as base } from "playwright-bdd";
import * as Pages from "./pages";

const { SignInPage, MessagePage, ShortApplyPage, PersonalDetailsPage, RegistrationPage, MaturityOptionsPage, NoticeToWithdrawPage, FooterPage, AccountsPage, SecuritySettingsPage, NominatedAccountPage, AgentLoginPage, AgentPortalPage, AgentCustomerPage } = Pages;
const createTestFunction=(PageClass)=>async({page},use)=>{
    await use(new PageClass(page));
}
export const test=base.extend({
signInPage: createTestFunction(SignInPage),
messagePage: createTestFunction(MessagePage),
shortApplyPage: createTestFunction(ShortApplyPage),
personalDetailsPage: createTestFunction(PersonalDetailsPage),
registrationPage: createTestFunction(RegistrationPage),
maturityOptionsPage: createTestFunction(MaturityOptionsPage),
noticeToWithdrawPage: createTestFunction(NoticeToWithdrawPage),
footerPage: createTestFunction(FooterPage),
accountsPage: createTestFunction(AccountsPage),
securitySettingsPage: createTestFunction(SecuritySettingsPage),
nominatedAccountPage: createTestFunction(NominatedAccountPage),
agentLoginPage: createTestFunction(AgentLoginPage),
agentPortalPage: createTestFunction(AgentPortalPage),
agentCustomerPage: createTestFunction(AgentCustomerPage)
});
