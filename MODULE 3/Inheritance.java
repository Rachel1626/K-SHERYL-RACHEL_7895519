public class Inheritance {
    public static void main(String[] args) {
        Animal animal = new Animal();
        animal.sound();
        Dog dog = new Dog();
        dog.sound(); 
    }
    public static class Animal {
        void sound() {
            System.out.println("All animals makes a sound.");
        }
    }
    public static class Dog extends Animal {
        void sound() {
            System.out.println("The dog barks.");
        }
    }
}
