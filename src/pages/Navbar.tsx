import { StaggeredMenu } from "./StaggeredMenu";

export default function Navbar() {
  const menuItems = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '/home' },
    { label: 'Projects', ariaLabel: 'View selected work', link: '/projects' },
    { label: 'Achievements', ariaLabel: 'See my achievements', link: '/achievements' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
  ];

  const socialItems = [
    { label: 'GitHub', link: 'https://github.com/hevanharish-sys' },
    { label: 'LinkedIn', link: 'https://linkedin.com' }
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-[100] pointer-events-none">
      <StaggeredMenu
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displaySocials={true}
        displayItemNumbering={true}
        menuButtonColor="#ffffff"
        openMenuButtonColor="#fff"
        changeMenuColorOnOpen={true}
        colors={['#0ea5e9', '#050505']}
        accentColor="#0ea5e9"
      />
    </div>
  );
}
