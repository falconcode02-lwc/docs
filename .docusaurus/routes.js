import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/ffdocs/blog',
    component: ComponentCreator('/ffdocs/blog', 'd0f'),
    exact: true
  },
  {
    path: '/ffdocs/blog/archive',
    component: ComponentCreator('/ffdocs/blog/archive', '3d4'),
    exact: true
  },
  {
    path: '/ffdocs/blog/authors',
    component: ComponentCreator('/ffdocs/blog/authors', '931'),
    exact: true
  },
  {
    path: '/ffdocs/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/ffdocs/blog/authors/all-sebastien-lorber-articles', '3ec'),
    exact: true
  },
  {
    path: '/ffdocs/blog/authors/yangshun',
    component: ComponentCreator('/ffdocs/blog/authors/yangshun', 'e5f'),
    exact: true
  },
  {
    path: '/ffdocs/blog/first-blog-post',
    component: ComponentCreator('/ffdocs/blog/first-blog-post', '4e6'),
    exact: true
  },
  {
    path: '/ffdocs/blog/long-blog-post',
    component: ComponentCreator('/ffdocs/blog/long-blog-post', '50d'),
    exact: true
  },
  {
    path: '/ffdocs/blog/mdx-blog-post',
    component: ComponentCreator('/ffdocs/blog/mdx-blog-post', '312'),
    exact: true
  },
  {
    path: '/ffdocs/blog/tags',
    component: ComponentCreator('/ffdocs/blog/tags', '491'),
    exact: true
  },
  {
    path: '/ffdocs/blog/tags/docusaurus',
    component: ComponentCreator('/ffdocs/blog/tags/docusaurus', '694'),
    exact: true
  },
  {
    path: '/ffdocs/blog/tags/facebook',
    component: ComponentCreator('/ffdocs/blog/tags/facebook', 'f59'),
    exact: true
  },
  {
    path: '/ffdocs/blog/tags/hello',
    component: ComponentCreator('/ffdocs/blog/tags/hello', '56f'),
    exact: true
  },
  {
    path: '/ffdocs/blog/tags/hola',
    component: ComponentCreator('/ffdocs/blog/tags/hola', '704'),
    exact: true
  },
  {
    path: '/ffdocs/blog/welcome',
    component: ComponentCreator('/ffdocs/blog/welcome', '99e'),
    exact: true
  },
  {
    path: '/ffdocs/markdown-page',
    component: ComponentCreator('/ffdocs/markdown-page', 'bc0'),
    exact: true
  },
  {
    path: '/ffdocs/docs',
    component: ComponentCreator('/ffdocs/docs', 'cbb'),
    routes: [
      {
        path: '/ffdocs/docs',
        component: ComponentCreator('/ffdocs/docs', 'eae'),
        routes: [
          {
            path: '/ffdocs/docs',
            component: ComponentCreator('/ffdocs/docs', '419'),
            routes: [
              {
                path: '/ffdocs/docs/category/development',
                component: ComponentCreator('/ffdocs/docs/category/development', '0a2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/category/editor',
                component: ComponentCreator('/ffdocs/docs/category/editor', 'f25'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/category/getting-started',
                component: ComponentCreator('/ffdocs/docs/category/getting-started', '9d5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/category/js-syntax',
                component: ComponentCreator('/ffdocs/docs/category/js-syntax', 'e27'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/category/parameters',
                component: ComponentCreator('/ffdocs/docs/category/parameters', 'd11'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/category/sql-syntax',
                component: ComponentCreator('/ffdocs/docs/category/sql-syntax', 'cb8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/develop/backend',
                component: ComponentCreator('/ffdocs/docs/develop/backend', 'faf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/develop/database',
                component: ComponentCreator('/ffdocs/docs/develop/database', '07f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/develop/frontend',
                component: ComponentCreator('/ffdocs/docs/develop/frontend', '391'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/develop/installation',
                component: ComponentCreator('/ffdocs/docs/develop/installation', '546'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/develop/temportal',
                component: ComponentCreator('/ffdocs/docs/develop/temportal', 'b53'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/condition',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/condition', '804'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/controller',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/controller', '1b7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/function',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/function', '2a9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/js-syntax/js-object-to-map',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/js-syntax/js-object-to-map', 'e45'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/model',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/model', '5f0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/object',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/object', 'fb4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/parameters/CreateResponse',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/parameters/CreateResponse', 'f2b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/parameters/FInputRequest',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/parameters/FInputRequest', '2c4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/parameters/FRequest',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/parameters/FRequest', '130'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/parameters/FunctionResponse',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/parameters/FunctionResponse', 'ac3'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/parameters/InputResponse',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/parameters/InputResponse', '23a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/sql-syntax/insert',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/sql-syntax/insert', 'b89'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/sql-syntax/select',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/sql-syntax/select', '1e0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/getting-started/code-editor/sql-syntax/update',
                component: ComponentCreator('/ffdocs/docs/getting-started/code-editor/sql-syntax/update', 'a84'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ffdocs/docs/intro',
                component: ComponentCreator('/ffdocs/docs/intro', '1d7'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/ffdocs/',
    component: ComponentCreator('/ffdocs/', '451'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
