import java.sql.*;

public class TransactionDemo {

    public static void transfer(Connection con, int from, int to, double amount)
            throws Exception {

        con.setAutoCommit(false);

        try {

            PreparedStatement debit = con.prepareStatement(
                    "UPDATE accounts SET balance = balance - ? WHERE id = ?");
            debit.setDouble(1, amount);
            debit.setInt(2, from);
            debit.executeUpdate();

            PreparedStatement credit = con.prepareStatement(
                    "UPDATE accounts SET balance = balance + ? WHERE id = ?");
            credit.setDouble(1, amount);
            credit.setInt(2, to);
            credit.executeUpdate();

            con.commit();
            System.out.println("Transfer Successful");

        } catch (Exception e) {
            con.rollback();
            System.out.println("Transfer Failed. Rolled Back.");
        }
    }

    public static void main(String[] args) {

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            Connection con = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/studentdb",
                    "root",
                    "123456");

            transfer(con, 1, 2, 500);

            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}