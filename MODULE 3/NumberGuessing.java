
import java.util.*;     
public class NumberGuessing {
    public static void main(String[] args) {
        Random random = new Random();
        int target = random.nextInt(100) + 1; 
        int ans = 0;
        Scanner scanner = new Scanner(System.in);
        System.out.println("Try to guess the number between 1 and 100.");
        while (ans != target) {
            System.out.print("Enter your guess: ");
            ans = scanner.nextInt();
            if (ans < target) {
                System.out.println("Too low Try again.");
            } else if (ans > target) {
                System.out.println("Too high Try again.");
            } else {
                System.out.println("You've guessed the number");
            }
        }
        scanner.close();
    }
}
