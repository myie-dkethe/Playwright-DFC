export class FooterPage {
  constructor(page) {
    this.page = page;
    this.footer = page.getByRole('contentinfo');
    this.logo = this.footer.getByRole('img', { name: 'DF Capital' });
    this.legalText = this.footer.getByText(/DF Capital is a trading name of DF Capital Bank Limited/);
  }

  link(name) {
    return this.footer.getByRole('link', { name, exact: true });
  }
}
