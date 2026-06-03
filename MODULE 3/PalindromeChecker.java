import java.util.Scanner;
public class PalindromeChecker {
    public static void main(String[] args) {
        Scanner s=new Scanner (System.in);
        System.out.println("Enter a string:");
        String str=s.nextLine();
        String reversed = new StringBuilder(str).reverse().toString();
        if (str.equals(reversed)) {
            System.out.println(str + " is a palindrome.");
        } else {
            System.out.println(str + " is not a palindrome.");
        }
    }
}
