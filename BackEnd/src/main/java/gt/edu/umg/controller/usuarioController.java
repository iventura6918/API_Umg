/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gt.edu.umg.controller;

import gt.edu.umg.model.usuario;
import gt.edu.umg.repository.usuarioRepository;
import java.util.HashMap;
import java.util.Map;
import javax.inject.Inject;
import javax.ws.rs.Consumes;
import javax.ws.rs.POST;
import javax.ws.rs.Path;
import javax.ws.rs.Produces;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;

/**
 *
 * @author whiteHat
 */
@Path("/login")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)

public class usuarioController {
    
    @Inject
    usuarioRepository usuarioRepository;

    @POST
    public Response login(Map<String, String> body) {
        String usuario = body.get("nombre");
        String password = body.get("contrasena");

        usuario u = usuarioRepository.findUsuario(usuario, password);

        if (u != null) {
            Map<String, Object> respuesta = new HashMap<>();
            respuesta.put("idUsuario", u.getIdUsuario());
            respuesta.put("nombre", u.getNombre());
            //respuesta.put("usuario", u.getNombre());
            return Response.ok(respuesta).build();
        } else {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(Map.of("mensaje", "Usuario o contraseña incorrectos"))
                    .build();
        }
    }
    
}
