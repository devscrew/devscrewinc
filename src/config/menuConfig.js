// Menu configuration for DevsCrew Inc. website
// Supports up to 3 levels of submenu
const menuConfig = {
  "menu": [
    {
      "path": "/",
      "label": "Home"
    },
    {
      "path": "/about",
      "label": "About Us"
    },
    {
      "path": "/services",
      "label": "Services",
      "submenu": [
        {
          "path": "/netsuite",
          "label": "NetSuite ERP Solutions",
          "submenu": [
            {
              "path": "/netsuite/implementation",
              "label": "Implementation Services"
            },
            {
              "path": "/netsuite/customization",
              "label": "Customization"
            },
            {
              "path": "/netsuite/integration",
              "label": "Integration Services"
            }
          ]
        },
        {
          "path": "/suitecommerce",
          "label": "SuiteCommerce Solutions",
          "submenu": [
            {
              "path": "/suitecommerce/customization",
              "label": "Customization"
            },
            {
              "path": "/suitecommerce/development",
              "label": "Development Services"
            }
          ]
        },
        {
          "path": "/mobile-development",
          "label": "Mobile Development",
          "submenu": [
            {
              "path": "/mobile-development/react-native",
              "label": "React Native Apps"
            },
            {
              "path": "/mobile-development/flutter",
              "label": "Flutter Apps"
            },
            {
              "path": "/mobile-development/mobile-experiences",
              "label": "Mobile Experiences"
            }
          ]
        }
      ]
    },
    {
      "path": "/contact",
      "label": "Contact"
    }
  ],

  // Footer link columns. Internal paths ("/...") use client-side routing.
  "footer": {
    "columns": [
      {
        "heading": "Services",
        "links": [
          { "path": "/netsuite", "label": "NetSuite Implementation" },
          { "path": "/suitecommerce", "label": "SuiteCommerce Customization" },
          { "path": "/services", "label": "Integration Services" },
          { "path": "/mobile-development/react-native", "label": "React Native Apps" },
          { "path": "/mobile-development/flutter", "label": "Flutter Apps" },
          { "path": "/services", "label": "Support & Maintenance" }
        ]
      },
      {
        "heading": "Company",
        "links": [
          { "path": "/about", "label": "About Us" },
          { "path": "/contact", "label": "Contact" },
          { "path": "/blog", "label": "Blog" }
        ]
      }
    ],
    // Add these back once the pages exist, e.g.:
    // { "path": "/privacy-policy", "label": "Privacy Policy" },
    // { "path": "/terms-of-service", "label": "Terms of Service" }
    "legal": []
  }
};

export default menuConfig;