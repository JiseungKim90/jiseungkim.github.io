// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Authors are listed in alphabetical order unless marked with *.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-our-paper-hybrid-of-lattice-reduction-and-meet-lwe-via-near-collision-on-babai-s-plane-has-been-accepted-to-designs-codes-and-cryptography",
          title: 'Our paper “Hybrid of Lattice-reduction and Meet-LWE via Near-Collision on Babai’s Plane” has...',
          description: "",
          section: "News",},{id: "news-our-paper-insecurity-of-forward-secure-equality-test-for-secure-data-sharing-in-healthcare-systems-has-been-accepted-to-ieee-internet-of-things-journal",
          title: 'Our paper “Insecurity of Forward Secure Equality Test for Secure Data Sharing in...',
          description: "",
          section: "News",},{id: "news-our-paper-from-perfect-to-approximate-hints-efficient-lwe-secret-recovery-leveraging-low-hamming-weight-has-been-accepted-to-ieee-s-amp-amp-p-2026",
          title: 'Our paper “From Perfect to Approximate Hints: Efficient LWE Secret Recovery Leveraging Low...',
          description: "",
          section: "News",},{id: "news-our-paper-revisiting-shamir-secret-sharing-for-threshold-fully-homomorphic-encryption-has-been-accepted-to-acm-ccs-2026",
          title: 'Our paper “Revisiting Shamir Secret Sharing for Threshold Fully Homomorphic Encryption” has been...',
          description: "",
          section: "News",},{id: "news-our-paper-a-private-identifier-system-from-scalable-private-set-union-has-been-accepted-to-iet-information-security",
          title: 'Our paper “A Private-Identifier System from Scalable Private Set Union” has been accepted...',
          description: "",
          section: "News",},{id: "news-our-paper-shuffling-is-not-enough-breaking-permutation-based-model-confidentiality-in-hybrid-fhe-inference-has-been-accepted-to-esorics-2026",
          title: 'Our paper “Shuffling is Not Enough: Breaking Permutation-Based Model Confidentiality in Hybrid FHE...',
          description: "",
          section: "News",},{id: "news-our-paper-key-recovery-of-the-edge-based-quantum-secure-fully-homomorphic-encryption-scheme-has-been-accepted-to-ieee-transactions-on-consumer-electronics",
          title: 'Our paper “Key Recovery of the Edge-Based Quantum-Secure Fully Homomorphic Encryption Scheme” has...',
          description: "",
          section: "News",},{id: "news-our-paper-cca2-attacks-on-the-revocable-policy-hiding-bilateral-access-control-scheme-with-equality-test-for-iiot-environment-has-been-accepted-to-ieee-internet-of-things-journal",
          title: 'Our paper “CCA2 Attacks on the Revocable Policy Hiding Bilateral Access Control Scheme...',
          description: "",
          section: "News",},{id: "news-our-paper-enhanced-private-set-union-from-secret-shared-private-membership-test-has-been-accepted-to-scientific-reports",
          title: 'Our paper “Enhanced Private Set Union from Secret-Shared Private Membership Test” has been...',
          description: "",
          section: "News",},{id: "news-our-paper-reaction-attack-on-ckks-deployments-with-asymptotically-optimal-query-complexity-has-been-accepted-to-ieee-s-amp-amp-p-2027",
          title: 'Our paper “Reaction Attack on CKKS Deployments with Asymptotically Optimal Query Complexity” has...',
          description: "",
          section: "News",},{id: "news-our-paper-reduce-and-prange-revisiting-prange-s-isd-for-solving-sd-rsd-over-large-fields-has-been-accepted-to-ieee-transactions-on-information-theory",
          title: 'Our paper “Reduce and Prange: Revisiting Prange’s ISD for Solving SD/RSD over Large...',
          description: "",
          section: "News",},{id: "news-our-paper-comments-on-attribute-based-hierarchical-access-control-with-extendable-policy-has-been-accepted-to-ieee-transactions-on-information-forensics-and-security",
          title: 'Our paper “Comments on “Attribute-Based Hierarchical Access Control With Extendable Policy”” has been...',
          description: "",
          section: "News",},{id: "news-our-paper-obfuscated-llm-states-still-identify-their-inputs-has-been-accepted-to-ndss-2027",
          title: 'Our paper “Obfuscated LLM States Still Identify Their Inputs” has been accepted to...',
          description: "",
          section: "News",},{id: "news-our-paper-adaptive-input-secure-updatable-private-set-operations-has-been-accepted-to-usenix-security-2027",
          title: 'Our paper “Adaptive-Input-Secure Updatable Private Set Operations” has been accepted to USENIX Security...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%69%73%65%75%6E%67%6B%69%6D@%6A%62%6E%75.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=_-ziFRMAAAAJ", "_blank");
        },
      },{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.org/pid/70/7865-1", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
