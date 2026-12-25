// The publishable key is meant to be public: what it can reach is decided by the rules in db/001_schema.sql.
const CX = {
  name: 'Croatia Experiences',
  api: 'https://elwxronepyprghbufvwr.supabase.co',
  key: 'sb_publishable_BtAnP9_2dLWfp5Bdyzqt6w_f4rUr509',
  commission: 10,
  contact: 'booking@dubrovnik-boat-trips.com',
};

// The site's own folder, so town and tour pages at their own addresses still find everything.
const ROOT = new URL('.', document.currentScript.src).pathname;
{ const b = document.querySelector('base') || document.head.insertBefore(document.createElement('base'), document.head.firstChild); b.href = location.origin + ROOT; }
