import java.util.Scanner;
public class GradeCalculator {
    public static void main(String[] args) {
        Scanner s=new Scanner(System.in);
        System.out.println("Enter marks upto 100:");
        int marks = s.nextInt();
        char grade;

        if (marks<=100 &&marks>=0) {
            if (marks >= 90) {
                grade = 'A';
            } else if (marks >= 80 && marks < 90) {
                grade = 'B';
            } else if (marks >= 70 && marks < 80) {
                grade = 'C';
            } else if (marks >= 60 && marks < 70) {
                grade = 'D';
            } else {
                grade = 'F';
            }
        } else {
            System.out.println("Please enter marks between 0 and 100.");
            return;
        }
        System.out.println("Grade: " + grade);
    }
}
