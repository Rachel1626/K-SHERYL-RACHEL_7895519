
import java.lang.reflect.*;

class Sample {

    public void display() {
        System.out.println("Hello from Reflection");
    }
}

public class ReflectionDemo {

    public static void main(String[] args) {
        try {

            Class<?> c = Class.forName("Sample");

            Object obj =
                    c.getDeclaredConstructor().newInstance();

            Method[] methods = c.getDeclaredMethods();

            for (Method m : methods) {
                System.out.println("Method Name: "
                        + m.getName());

                m.invoke(obj);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}