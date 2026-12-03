/*
  Hazlehurst Community Guide: site data
  ------------------------------
  Everything people will want to add or change lives in this file.
  To add a listing or event, copy an existing entry, paste it below,
  and change the values. Keep the commas between entries.

  Fields you can leave out: anything marked "optional".
*/

// Contact details and links used across the site.
// Replace these before you publish.
const SITE = {
  contactEmail: "you@example.com",
  githubRepo: "https://github.com/duquantillman/hazlehurst-hometown",
  builtBy: "DuQuan Tillman Solutions",
};

/*
  EVENTS
  date:        "YYYY-MM-DD", or null if the date isn't set yet
  dateLabel:   optional. Shown instead of the date, e.g. "Summer 2027"
  time:        optional. e.g. "10 a.m. to 4 p.m."
  title:       the event name
  where:       place name or address
  description: one or two sentences
  link:        optional. A web page with more details
  sample:      optional. Set to true for placeholder entries
*/
const EVENTS = [
  {
    date: "2026-08-22",
    title: "Robert Johnson Crossroad Blues Festival",
    where: "Ragsdale Avenue, downtown",
    description: "A free, family-friendly day of blues downtown, organized with Robert Johnson's family.",
  },
  {
    date: null,
    dateLabel: "Spring 2027, date to be announced",
    title: "Robert Johnson Blues Festival",
    where: "Location to be announced",
    description: "Hazlehurst's yearly celebration of Robert Johnson, held around his May 8 birthday. Check back for the date.",
  },
  {
    date: null,
    dateLabel: "Your date",
    title: "Your event here",
    where: "Your location",
    description: "Church anniversary, homecoming, fundraiser or game night: if it's open to the community, it belongs on this board.",
    sample: true,
  },
];

/*
  LISTINGS
  category:    "business", "church", "school" or "community"
  name:        the name people know it by
  description: one sentence about what they do
  address:     optional
  phone:       optional
  website:     optional. Full address starting with https://
  sample:      optional. Set to true for placeholder entries
*/
const LISTINGS = [
  {
    category: "business",
    name: "DuQuan Tillman Solutions",
    description: "Websites, tech help and consulting for small businesses, churches and nonprofits.",
  },
  {
    category: "community",
    name: "DeArrius Rhymes Foundation",
    description: "Awards the Presidential Scholarship to Hazlehurst High School students each spring.",
  },
  {
    category: "school",
    name: "Hazlehurst City School District",
    description: "Public schools serving Hazlehurst students from pre-K through 12th grade.",
  },
  {
    category: "business",
    name: "Your business here",
    description: "Barbershop, restaurant, salon, auto shop or catering: get listed free.",
    address: "Your address",
    phone: "Your phone number",
    sample: true,
  },
  {
    category: "church",
    name: "Your church here",
    description: "Add your service times so visitors and folks coming home know when to come.",
    address: "Your address",
    sample: true,
  },
];
