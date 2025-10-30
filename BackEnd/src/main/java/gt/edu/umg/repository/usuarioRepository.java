/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gt.edu.umg.repository;

import gt.edu.umg.model.usuario;
import io.quarkus.hibernate.orm.panache.PanacheRepository;
import javax.enterprise.context.RequestScoped;

/**
 *
 * @author whiteHat
 */
@RequestScoped
public class usuarioRepository implements PanacheRepository<usuario>{
    
    
    public usuario findUsuario(String nombre, String pass){
        return find("nombre = ?1 and contrasena = ?2", nombre, pass).firstResult();
    }
    
}
