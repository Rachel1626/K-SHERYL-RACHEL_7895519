public class MethodOverloading {
    public static void main(String[] args) {
        System.out.println("Sum of 2 integers: " + sum(2, 3));
        System.out.println("Sum of 2 doubles: " + sum(2.5, 3.5));
        System.out.println("Sum of 3 integers " + sum(1, 2, 3));
    }
    public static int sum(int a, int b) {
        return a + b;
    }
    public static double sum(double a, double b) {
        return a + b;
    }
    public static int sum(int a, int b, int c) {
        return a + b + c;
    }
}
