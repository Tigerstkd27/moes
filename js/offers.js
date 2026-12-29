// Temporary offers stay separate from permanent enrollment and membership sections.
const sidekicksSignupUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdlkspLxR5glkGz_iOgDIr5CWPjnzqWe6WcUtSxllFTaL0uAQ/viewform';
const sidekicksOffers = [{
  id: 'parade-bonus-2026',
  status: 'archived', featured: true,
  kicker: 'Atwater Christmas Parade · New Students',
  title: 'Parade Bonus: 4 Extra Weeks Free',
  description: 'Choose the 8- or 12-week Christmas special and get four extra weeks of Taekwondo at no extra cost.',
  family: '50% off additional family members',
  bullets: ['8-week special: $149 for 12 weeks total', '12-week special: $199 for 16 weeks total', 'Free uniform', 'No registration fee'],
  note: 'Send PARADE by Facebook message or email by Friday, Dec. 4 at 11:59 p.m. Pacific. Enroll by Monday, Dec. 7. New students only. The four-week plan is not included.',
  image: 'images/offers/parade-bonus-2026.webp',
  imageAlt: 'Atwater Christmas Parade bonus: four extra weeks free with the eight- or twelve-week new-student special, 50% off additional family members, free uniform and no registration fee. Claim by Friday, December 4 at 11:59 p.m.; enroll by Monday, December 7.',
  signupUrl: 'https://m.me/sidekicksmerced',
  buttonLabel: 'Message Us “PARADE”',
  startsAt: '2026-12-03T21:00:00-08:00', endsAt: '2026-12-05T00:00:00-08:00'
}, {
  id: 'pick-your-special-2026',
  status: 'active', featured: true,
  kicker: 'Christmas Taekwondo Special · New Students',
  title: 'Pick Your Special',
  description: 'Give a Christmas gift that builds confidence, focus, and skills for life.',
  family: '50% off for an additional family member',
  bullets: ['4 weeks for $89', '8 weeks for $149', '12 weeks for $199', 'Free uniform', 'No registration fee'],
  image: 'images/offers/pick-your-special-2026.webp',
  imageAlt: 'Moe’s Sidekicks Pick Your Special flyer: 4 weeks for $89, 8 weeks for $149, 12 weeks for $199, 50% off for an additional family member, free uniform and no registration fee.',
  signupUrl: 'https://m.me/sidekicksmerced',
  buttonLabel: 'Message Us to Pick Your Special',
  note: 'Extended through Monday, December 14, 2026 at 11:59 p.m. Pacific.',
  startsAt: null, endsAt: '2026-12-15T00:00:00-08:00'
}, {
  id: 'kick-off-2027',
  status: 'archived', featured: true,
  kicker: 'New Year Taekwondo Special · New Students',
  title: 'Kick Off 2027 with Sidekicks!',
  description: 'New year. New goals. Let’s get moving.',
  price: '6 weeks for $129',
  family: 'Add a second new student from the same family for just $27 ($156 total for two).',
  bullets: ['New students only', 'Start in January 2027', 'Free uniform', 'No registration fee'],
  image: 'images/offers/new-year-2027.webp',
  imageAlt: 'Kick Off 2027 with Sidekicks Taekwondo: new students start in January. Six weeks for $129, free uniform, no registration fee. Add a second family member for $27. Message NEW YEAR to get started.',
  signupUrl: 'https://m.me/sidekicksmerced',
  buttonLabel: 'Message Us “NEW YEAR”',
  startsAt: '2026-12-15T00:00:00-08:00', endsAt: '2027-01-01T00:00:00-08:00'
}, {
  id: 'new-student-january-2027',
  status: 'active', featured: true, previewBeforeStart: true,
  kicker: '2027 New Year · New Students',
  title: 'New Year New Student Special',
  description: 'New year. New goals. Start your Taekwondo journey with Sidekicks!',
  price: '4 weeks for $99',
  family: 'Add a second new student from the same family for just $27 ($126 total for two).',
  bullets: ['New students only', 'Free uniforms', 'No registration fees'],
  note: 'New enrollment starts January 1, 2027. Regular classes resume January 4. Message Master Moe to confirm your first class and register.',
  image: 'images/offers/new-student-january-2027.webp',
  imageAlt: '2027 New Year New Student Special: new enrollment starts January 1, four weeks for $99, add a family member for $27, free uniforms, no registration fees.',
  signupUrl: 'https://m.me/sidekicksmerced',
  buttonLabel: 'Message Us “NEW YEAR”',
  startsAt: '2027-01-01T00:00:00-08:00', endsAt: null
}, {
  id: 'rate-lock-2026', status: 'active', featured: true,
  kicker: 'Register by December 31, 2026',
  title: 'Lock In Your Rate Before 2027',
  description: 'Membership rates are going up in 2027. Register this year to lock in current membership rates.',
  price: 'Register now. Keep your rate.',
  bullets: ['Register by December 31, 2026', 'Keep your rate for as long as your membership stays active', 'Message Master Moe to get started and confirm your membership rate'],
  note: 'Applies to ongoing membership tuition.',
  image: 'images/offers/rate-lock-2026.png',
  imageAlt: 'Moe’s Sidekicks: lock in your rate before rates go up in 2027. Register by December 31, 2026. Keep your rate for as long as your membership stays active. Message us to enroll.',
  signupUrl: 'https://m.me/sidekicksmerced', buttonLabel: 'Message Us to Lock In Your Rate',
  startsAt: null, endsAt: '2027-01-01T00:00:00-08:00'
}, {
  id: 'christmas-new-year-2026',
  status: 'archived', featured: true,
  kicker: 'Limited to the first 10 registrations',
  title: 'Christmas & New Year’s Special',
  description: 'Unlimited Taekwondo classes during December 2026 and January 2027.',
  price: 'Only $99',
  family: '27% off each additional family member',
  bullets: ['December 2026 & January 2027', 'Limited to the first 10 registrations', 'Each family counts as one registration'],
  note: 'Message Master Moe to check availability, register, and confirm your class schedule. Visit us at 1279 Broadway Avenue, Atwater.',
  image: 'images/offers/christmas-new-year-special-2026.jpg',
  imageAlt: 'Moe’s Sidekicks Christmas and New Year’s Special: unlimited classes December 2026 and January 2027 for $99; first 10 registrations; each family counts as one registration; 27% off each additional family member.',
  signupUrl: 'https://m.me/sidekicksmerced',
  buttonLabel: 'Ask About the $99 Holiday Special',
  startsAt: null, endsAt: '2027-02-01T00:00:00-08:00'
}, {
  id: 'family-holiday-november-2026',
  status: 'archived',
  featured: true,
  kicker: 'Register by November 10, 2026',
  title: 'Family Holiday Special',
  description: 'Train together with unlimited classes from registration through Christmas.',
  price: '$249 for a family of 2',
  family: 'Add a family member for only $50',
  bullets: ['Unlimited classes now through Christmas', 'Register by November 10, 2026'],
  note: 'Message Master Moe to register and confirm your class schedule.',
  image: 'images/offers/family-holiday-november-2026.png',
  imageAlt: 'Moe’s Sidekicks New Family Holiday Special: $249 for a family of 2, unlimited classes now through Christmas, register by November 10; add a family member for $50.',
  signupUrl: 'https://m.me/sidekicksmerced',
  buttonLabel: 'Message Us to Register',
  startsAt: null,
  endsAt: '2026-11-11T00:00:00-08:00'
}, {
  id: 'holiday-special-2026',
  status: 'archived',
  featured: true,
  kicker: 'Start as soon as you register',
  title: 'Holiday New Student Special',
  description: 'Unlimited classes until Christmas! The sooner you join, the more classes you get.',
  price: '$199',
  family: 'Add a family member for only $100',
  bullets: ['Unlimited classes until Christmas', 'Free uniforms', 'No registration fees'],
  note: 'Message Master Moe to register for the Holiday Special and confirm your class schedule. You can also register in person.',
  image: 'images/offers/holiday-special-2026.jpg',
  imageAlt: 'Moe’s Sidekicks Holiday New Student Special flyer: $199 unlimited classes until Christmas, add a family member for $100, free uniforms and no registration fees.',
  signupUrl: 'https://m.me/sidekicksmerced',
  buttonLabel: 'Message Us to Register for the Holiday Special',
  startsAt: null,
  endsAt: null
}, {
  id: 'one-year-paid-in-full-october-2026',
  status: 'active',
  featured: true,
  kicker: 'One year. Big commitment. Big savings!',
  title: 'One-Year Paid-in-Full Special',
  description: 'For new students and current active students: commit to a full year of Taekwondo and enjoy tuition savings plus free extras.',
  price: 'Save 25% through October 5',
  laterPrice: 'Save 20% through October 10',
  discountChangesAt: '2026-10-06T00:00:00-07:00',
  family: 'Paid in full · Families may split the total into 2 payments',
  bullets: ['1 FREE Premium Birthday Party', '1 FREE 50-Minute Massage', 'Your choice: a Deluxe Uniform OR a Set of 4 T-Shirts'],
  note: 'Your monthly tuition rate × 12 months, minus 25% through October 5, 2026, or 20% October 6–10, 2026. Current active students use their existing rate, based on when they started Sidekicks; new students use their starting rate. Message us “ONE YEAR” for your personalized total. Offer ends October 10, 2026.',
  image: 'images/offers/one-year-special-2026.png',
  imageAlt: 'Sidekicks one-year paid-in-full special: 25% off through October 5, 20% off October 6–10, free Premium Birthday Party and 50-minute massage, choice of black Deluxe Uniform with yellow belt or four T-shirts. Families may split into two payments.',
  signupUrl: 'https://m.me/sidekicksmerced',
  buttonLabel: 'Message Us for Your One-Year Total',
  startsAt: '2026-10-03T00:00:00-07:00',
  endsAt: '2026-10-11T00:00:00-07:00'
}, {
  id: 'beginner-week-autumn-2026',
  status: 'archived',
  kicker: 'Want to try it first?',
  title: 'Beginner Week',
  description: 'Meet Master Moe, attend age- and level-appropriate classes offered during your trial week, and see how Sidekicks feels before deciding to enroll.',
  price: 'Your first step',
  bullets: ['Your trial week runs Monday through Saturday', 'If you do not enroll, you owe nothing', 'If you enroll, the trial is included in your first paid period'],
  note: 'Starting later in the week does not extend the Saturday end date. If you then choose the Four-Week Starter Special, your trial week is part of those four weeks.',
  image: 'images/offers/beginner-week.png',
  imageAlt: 'Sidekicks Kickstart Confidence beginner week campaign',
  signupUrl: sidekicksSignupUrl + '?entry.1896718406=' + encodeURIComponent('Beginner Week — try it first'),
  buttonLabel: 'Request Your Beginner Week',
  startsAt: null,
  endsAt: null
}, {
  id: 'meet-and-greet-2026',
  status: 'active',
  kicker: 'Come meet us',
  title: 'Meet & Greet',
  description: 'Get to know Moe’s Sidekicks with a free 15-minute visit. Take a quick mini lesson, tour the studio, and get information and answers to your questions.',
  price: 'FREE · 15 minutes',
  bullets: ['Quick mini lesson', 'Studio tour', 'Information and time for your questions'],
  note: 'A simple first step to check out the studio. Master Moe personally confirms your visit time.',
  image: 'images/moes-sidekicks-logo.jpg',
  imageAlt: 'Moe’s Sidekicks Martial Arts logo',
  signupUrl: sidekicksSignupUrl + '?entry.1896718406=' + encodeURIComponent('Meet & Greet — free 15-minute visit'),
  buttonLabel: 'Request Your Meet & Greet',
  startsAt: null,
  endsAt: null
}, {
  id: 'four-week-starter-2026',
  status: 'archived',
  kicker: 'Ready to get started?',
  title: 'Four-Week Starter Special',
  description: 'Start building confidence and a training routine with our introductory four-week offer.',
  price: '$99 for four weeks',
  family: '$79 for each additional family member',
  bullets: ['Free uniform for each student', 'No registration fee', 'Sign up online or register in person'],
  note: 'Master Moe confirms the included class schedule and exact start/end dates before payment. Regular membership options follow the introductory period.',
  image: 'images/moes-sidekicks-logo.jpg',
  imageAlt: 'Moe’s Sidekicks Martial Arts logo',
  signupUrl: sidekicksSignupUrl + '?entry.1896718406=' + encodeURIComponent('Four-Week Starter Special — $99 first student / $79 additional family member'),
  buttonLabel: 'Start Your Four-Week Special',
  startsAt: null,
  endsAt: null
}];

(() => {
  const root = document.getElementById('active-offers-list');
  if (!root) return;
  const preview = ['localhost', '127.0.0.1'].includes(location.hostname);
  const now = Date.now();
  const isComingSoon = offer => offer.previewBeforeStart && offer.startsAt && now < Date.parse(offer.startsAt);
  // Only the scheduled seasonal offers appear in this section.
  const shown = sidekicksOffers.filter(offer => {
    if (!['pick-your-special-2026', 'new-student-january-2027'].includes(offer.id)) return false;
    if (preview && offer.status === 'draft') return true;
    return offer.status === 'active' && /^https:\/\//.test(offer.signupUrl)
      && (!offer.startsAt || now >= Date.parse(offer.startsAt) || isComingSoon(offer))
      && (!offer.endsAt || now < Date.parse(offer.endsAt));
  });
  if (!shown.length) {
    root.textContent = 'Ask us about upcoming beginner opportunities.';
    return;
  }
  root.replaceChildren();
  shown.forEach(offer => {
    const card = document.createElement('article');
    card.id = offer.id;
    card.className = 'offer-card' + (offer.featured ? ' offer-card-featured' : '');
    const header = document.createElement('div');
    header.className = 'offer-card-header';
    const picture = document.createElement('img');
    picture.src = offer.image;
    picture.alt = offer.imageAlt || offer.title;
    picture.width = 90;
    picture.height = 90;
    picture.loading = 'lazy';
    const heading = document.createElement('div');
    const kicker = document.createElement('p');
    kicker.className = 'offer-kicker';
    kicker.textContent = isComingSoon(offer) ? 'Coming January 1 · New Students' : offer.kicker;
    const title = document.createElement('h3');
    title.textContent = offer.title;
    heading.append(kicker, title);
    if (offer.featured) {
      const flyerLink = document.createElement('a');
      flyerLink.href = offer.image;
      flyerLink.className = 'offer-flyer-link';
      flyerLink.setAttribute('aria-label', 'View the full ' + offer.title + ' flyer');
      flyerLink.append(picture);
      card.append(flyerLink);
      header.append(heading);
    } else {
      header.append(picture, heading);
    }
    card.append(header);
    const paragraph = (text, className = '') => {
      if (!text) return;
      const element = document.createElement('p');
      element.textContent = text;
      element.className = className;
      card.append(element);
    };
    paragraph(offer.description);
    paragraph(offer.discountChangesAt && now >= Date.parse(offer.discountChangesAt) ? offer.laterPrice : offer.price, 'offer-price');
    paragraph(offer.family, 'offer-family');
    const list = document.createElement('ul');
    (offer.bullets || []).forEach(text => {
      const item = document.createElement('li');
      item.textContent = text;
      list.append(item);
    });
    card.append(list);
    if (isComingSoon(offer)) {
      paragraph('Preview only: new enrollment opens January 1, 2027. Regular classes resume January 4.', 'offer-note');
      paragraph('Check back January 1 to register!', 'offer-family');
    } else if (offer.status === 'draft') {
      paragraph(offer.note, 'offer-note');
      paragraph('Local draft — signup form and offer terms are being finalized.', 'offer-note');
    } else {
      paragraph(offer.note, 'offer-note');
      const link = document.createElement('a');
      link.className = 'btn btn-primary';
      link.href = offer.signupUrl;
      link.textContent = offer.buttonLabel || 'Request Your First Lesson';
      card.append(link);
      const emailLine = document.createElement('p');
      emailLine.className = 'offer-email';
      emailLine.append('Prefer email? ');
      const email = document.createElement('a');
      email.href = 'mailto:moessidekicks@gmail.com?subject=' + encodeURIComponent(offer.title + ' — request for information');
      email.textContent = 'moessidekicks@gmail.com';
      email.style.textDecoration = 'underline';
      emailLine.append(email);
      card.append(emailLine);
    }
    root.append(card);
  });
})();
