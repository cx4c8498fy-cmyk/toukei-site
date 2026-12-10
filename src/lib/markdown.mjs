import { visit } from 'unist-util-visit';

const revealLabels = {
  hint: 'ヒントを表示',
  solution: '詳細解答を表示',
};

const noteLabels = {
  supplement: '補足',
  alternative: '別解',
};

export function remarkReveal() {
  return (tree) => {
    visit(tree, 'containerDirective', (node) => {
      const question = node.name === 'question';
      if (!question && !Object.hasOwn(revealLabels, node.name)) return;

      const label = question
        ? node.children.shift()
        : { children: [{ type: 'text', value: revealLabels[node.name] }] };
      if (question && !label?.data?.directiveLabel) {
        throw new Error('一問一答には :::question[問題文] の形式で問題文を指定してください。');
      }

      node.data = { hName: 'details', hProperties: { className: question ? ['reveal', 'quiz-question'] : ['reveal'] } };
      node.children = [
        {
          type: 'paragraph',
          data: { hName: 'summary' },
          children: label.children,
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

export function remarkSolutionNotes() {
  return (tree) => {
    visit(tree, 'containerDirective', (node) => {
      if (!Object.hasOwn(noteLabels, node.name)) return;
      node.data = {
        hName: 'aside',
        hProperties: {
          className: ['solution-note', `solution-note--${node.name}`],
          ariaLabel: noteLabels[node.name],
        },
      };
      node.children.unshift({
        type: 'paragraph',
        data: { hProperties: { className: ['solution-note-label'] } },
        children: [{ type: 'text', value: noteLabels[node.name] }],
      });
    });
  };
}

export function rehypeFailOnMathError() {
  return (_tree, file) => {
    const error = file.messages.find((message) => message.source === 'rehype-katex');
    if (error) file.fail(error.cause?.message ?? error.reason, error.place);
  };
}
