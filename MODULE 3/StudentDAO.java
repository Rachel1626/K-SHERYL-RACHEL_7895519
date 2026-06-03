
import java.sql.*;

public class StudentDAO {

    Connection con;

    public StudentDAO() throws Exception {
        con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/studentdb",
                "root",
                "123456");
    }

    public void insertStudent(int id, String name)
            throws Exception {

        String sql =
                "INSERT INTO students(id,name) VALUES(?,?)";

        PreparedStatement ps =
                con.prepareStatement(sql);

        ps.setInt(1, id);
        ps.setString(2, name);

        ps.executeUpdate();
    }

    public void updateStudent(int id, String name)
            throws Exception {

        String sql =
                "UPDATE students SET name=? WHERE id=?";

        PreparedStatement ps =
                con.prepareStatement(sql);

        ps.setString(1, name);
        ps.setInt(2, id);

        ps.executeUpdate();
    }
    public static void main(String[] args) {
    try {
        StudentDAO dao = new StudentDAO();

        dao.insertStudent(3, "Rachel");
        dao.updateStudent(3, "Rachel K");

        System.out.println("Operations completed successfully.");
    } catch (Exception e) {
        e.printStackTrace();
    }
}
}