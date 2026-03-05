module.exports = {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow console.log",
      category: "Best Practices",
      recommended: true
    },
    schema: []
  },

  create(context) {
    return {
      CallExpression(node) {
        if (
          node.callee.object &&
          node.callee.object.name === "console" &&
          node.callee.property.name === "log"
        ) {
          context.report({
            node,
            message: "Avoid using console.log in production code."
          });
        }
      }
    };
  }
};