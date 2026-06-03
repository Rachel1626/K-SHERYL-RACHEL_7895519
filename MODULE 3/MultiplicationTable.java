import java.util.Scanner;
public class MultiplicationTable {
    public static void main(String[] args) {
        Scanner s=new Scanner (System.in);
        System.out.println("Enter a number:");
        int number=s.nextInt();
        System.out.println("Multiplication Table of " + number);
        for (int i = 1; i <= 10; i++) {
            System.out.println(number + " x " + i + " = " + (number * i));
        }
    }
}
