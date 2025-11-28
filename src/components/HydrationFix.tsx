"use client";

export function HydrationFix() {
  return (
    <script
      id="hydration-fix"
      // This script removes the cz-shortcut-listen attribute that some
      // browser extensions (like ColorZilla) inject on <body>, which
      // causes a React hydration mismatch between server and client HTML.
      dangerouslySetInnerHTML={{
        __html: `
          (function () {
            try {
              if (document && document.body) {
                if (document.body.hasAttribute('cz-shortcut-listen')) {
                  document.body.removeAttribute('cz-shortcut-listen');
                }

                const observer = new MutationObserver(function (mutations) {
                  for (var i = 0; i < mutations.length; i++) {
                    var mutation = mutations[i];
                    if (
                      mutation.type === 'attributes' &&
                      mutation.attributeName === 'cz-shortcut-listen'
                    ) {
                      document.body.removeAttribute('cz-shortcut-listen');
                    }
                  }
                });

                observer.observe(document.body, {
                  attributes: true,
                  attributeFilter: ['cz-shortcut-listen'],
                });
              }
            } catch (e) {
              // Fail silently; this is just a defensive hydration fix.
            }
          })();
        `,
      }}
    />
  );
}


