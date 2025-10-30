/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gt.edu.umg.repository;

import gt.edu.umg.model.cliente;
import io.quarkus.hibernate.orm.panache.PanacheRepository;
import java.util.List;
import javax.enterprise.context.RequestScoped;
import javax.persistence.Query;
import javax.transaction.Transactional;

/**
 *
 * @author whiteHat
 */
@RequestScoped
public class clienteRepository implements PanacheRepository<cliente> {

    @Transactional
    public void create(cliente newCliente) {
        this.persist(newCliente);
    }

    public List<cliente> findClientes() {
        try {
            Query q = getEntityManager().createQuery("SELECT C FROM cliente C");
            return q.getResultList();
        } catch (Exception e) {
            System.out.println("Error " + e);
            return null;
        }
    }

    public List<cliente> findCliente() {
        return listAll();
    }

    @Transactional
    public cliente find(Long idCliente) {
        return findById(idCliente);
    }

    @Transactional
    public void edit(cliente c) {
        getEntityManager().merge(c);
    }

  
    public void delete(int idCliente) {
        delete("idCliente", idCliente);
    }

    
    public List<cliente> findByNombre(String nombre) {
        return list("LOWER(nombre) LIKE ?1", "%" + nombre.toLowerCase() + "%");
    }

}
