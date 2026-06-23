import { LegalPage } from '../components/LegalPage';

export default function Cookies() {
  return (
    <LegalPage
      title="Cookie policy"
      updated="June 2026"
      intro="This policy explains how Pakiza uses cookies and similar technologies on our website."
      sections={[
        {
          heading: 'What cookies are',
          body: [
            'Cookies are small text files stored on your device that help a website work and remember your preferences.',
          ],
        },
        {
          heading: 'How we use them',
          body: [
            'We use essential cookies to run the site, and a small number of analytics cookies to understand how the site is used so we can improve it. We do not use cookies for third-party advertising.',
          ],
        },
        {
          heading: 'Managing cookies',
          body: [
            'You can control or delete cookies through your browser settings. Please note that blocking essential cookies may affect how parts of the site work.',
          ],
        },
        {
          heading: 'Contact us',
          body: ['If you have any questions about our use of cookies, please write to privacy@pakiza.app.'],
        },
      ]}
    />
  );
}
