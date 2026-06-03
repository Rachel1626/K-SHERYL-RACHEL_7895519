public class OperatorPrecedence {
    public static void main(String[] args) {
        int a = 10 + 5 * 2; // Multiplication has higher precedence than addition
        int b = (10 + 5) * 2; // Parentheses change the order of evaluation
        int c = 10 - 5 + 2; // Left to right evaluation for operators of the same precedence
        System.out.println("Result of a: " + a);
        System.out.println("Result of b: " + b);
        System.out.println("Result of c: " + c);
}
}