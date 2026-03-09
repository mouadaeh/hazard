import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;

import javax.swing.text.html.parser.Entity;

public class Main
{
    public static void main(String[] args) {
        EntityManagerFactory emf = jakarta.persistence.Persistence.createEntityManagerFactory("my-app");
        EntityManager em = emf.createEntityManager();
        Book book = new Book();
        book.setTitle("The Great Gatsby");
        book.setPrice(10.99f);
        book.setDescription("A novel by F. Scott Fitzgerald");
        book.setIsbn("978-3-16-148410-0");
        book.setNbOfPages(180);
        book.setIllustrations(false);
        em.getTransaction().begin();
        em.persist(book);
        em.getTransaction().commit();
        em.close();

    }
}
