import { LegalPage } from '../components/LegalPage';

export default function Terms() {
  return (
    <LegalPage
      title="Terms of service"
      updated="June 2026"
      intro="These terms set out the agreement between you and Pakiza when you use our app and website. Please read them carefully, as they explain your rights and responsibilities."
      sections={[
        {
          heading: 'Who can use Pakiza',
          body: [
            'You must be at least 18 years old and legally able to marry to use Pakiza. Membership is for people who are seeking marriage, not casual dating.',
          ],
        },
        {
          heading: 'Your account',
          body: [
            'You are responsible for the accuracy of your profile and for keeping your login details secure. Please keep to one person, one account, and let us know if you believe your account has been misused.',
          ],
        },
        {
          heading: 'Community standards',
          body: [
            'Treat every member with respect. Harassment, dishonesty, impersonation and any unlawful behaviour are not allowed, and may lead to your account being suspended or removed.',
          ],
        },
        {
          heading: 'Memberships and payments',
          body: [
            'Pakiza is free to join. Optional Premium and Gold memberships are billed through the app store you purchased from, and renew automatically unless you cancel before the renewal date.',
          ],
        },
        {
          heading: 'Your content',
          body: [
            'You own the content you share. You grant us a licence to display that content within Pakiza so the service can work, for as long as you choose to share it.',
          ],
        },
        {
          heading: 'Ending your membership',
          body: [
            'You may stop using Pakiza and delete your account at any time. We may suspend or close accounts that breach these terms or put other members at risk.',
          ],
        },
        {
          heading: 'Our responsibility',
          body: [
            'We build Pakiza with care, but we cannot guarantee that you will find a match. To the extent permitted by law, our liability to you is limited.',
          ],
        },
        {
          heading: 'Changes and contact',
          body: [
            'We may update these terms from time to time and will let you know of any material change. If you have questions, please write to support@pakiza.app.',
          ],
        },
      ]}
    />
  );
}
