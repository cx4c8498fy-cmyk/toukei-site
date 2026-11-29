import { visit } from 'unist-util-visit';

const revealLabels = {
  hint: 'ヒントを表示',
  solution: '詳細解答を表示',
};

export function remarkReveal() {
  return (tree) => {
    visit(tree, 'containerDirective', (node) => {
      if (!Object.hasOwn(revealLabels, node.name)) return;

      node.data = { hName: 'details', hProperties: { className: ['reveal'] } };
      node.children = [
        {
          type: 'paragraph',
          data: { hName: 'summary' },
          children: [{ type: 'text', value: revealLabels[node.name] }],
        },
        {
          type: 'blockquote',
          data: { hName: 'div', hProperties: { className: ['reveal-content'] } },
          children: node.children,
        },
      ];
    });
  };
}

export function rehypeFailOnMathError() {
  return (_tree, file) => {
    const error = file.messages.find((message) => message.source === 'rehype-katex');
    if (error) file.fail(error.cause?.message ?? error.reason, error.place);
  };
}
