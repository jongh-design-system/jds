export default {
  meta: {
    type: "problem",
    messages: {
      discarded:
        "함수 호출 앞의 void는 반환값을 버립니다. Promise를 반환하는 경우에도 오류를 처리하지 않습니다.",
    },
  },
  create(context) {
    return {
      "UnaryExpression[operator='void']:matches([argument.type='CallExpression'], [argument.type='ChainExpression'][argument.expression.type='CallExpression'])"(
        node,
      ) {
        context.report({ node, messageId: "discarded" })
      },
    }
  },
}
