import java.util.*;
public class SimpleCalculator {
    public static void main(String[] args) {
        Scanner s=new Scanner(System.in);
        System.out.println("Enter first number:");
        int a=s.nextInt();  
        System.out.println("Enter second number:");
        int b=s.nextInt();
        System.out.println("---------MENU---------");
        System.out.println("1.Addition");
        System.out.println("2.Subtraction");   
        System.out.println("3.Multiplication");
        System.out.println("4.Division");
        System.out.println("Enter your choice:");
        int choice=s.nextInt();
        switch(choice){
            case 1:
                System.out.println("Result:"+(a+b));
                break;
            case 2:
                System.out.println("Result:"+(a-b));
                break;
            case 3:
                System.out.println("Result:"+(a*b));
                break;
            case 4:
                if(b!=0){
                    System.out.println("Result:"+(a/b));
                }else{
                    System.out.println("Division with zero is not allowed");
                }
                break;
            default:
                System.out.println("invalid choice");
        }
    }
}
