/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gt.edu.umg.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import gt.edu.umg.model.cliente;
import gt.edu.umg.repository.clienteRepository;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.inject.Inject;
import javax.ws.rs.Consumes;
import javax.ws.rs.GET;
import javax.ws.rs.POST;
import javax.ws.rs.PUT;
import javax.ws.rs.Path;
import javax.ws.rs.PathParam;
import javax.ws.rs.Produces;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

/**
 *
 * @author whiteHat
 */
@Path("/cliente")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)

public class clienteController {
    
    @Inject
    clienteRepository clienteRepo;
    
    @POST
    public Response guardarNuevoCliente(cliente newCliente) {
        //System.out.println("Nuevo Cliente" + newCliente.toString());
        
        //JSONObject JsonRespuesta = new JSONObject();
        Map<String, Object> JsonRespuesta = new HashMap<>();
        
        try {
            clienteRepo.create(newCliente);
            JsonRespuesta.put("Estado", 1);
            JsonRespuesta.put("Correcto", "Insertado con exito!");
            
            return Response.ok().entity(JsonRespuesta).build();
        } catch (Exception e) {
        }
        JsonRespuesta.put("Estado", 0);
        JsonRespuesta.put("Error", "No se inserto");
        return Response.serverError().entity(JsonRespuesta).build();
    }
    
    @GET
    public Response findClientes(){
        JSONObject JsonRespuesta = new JSONObject();
        try {
            
            List<cliente> lista = clienteRepo.findClientes();
            ObjectMapper objMaper = new ObjectMapper();
            String jsonArray = objMaper.writeValueAsString(lista);
            JSONParser parser = new JSONParser();
            
            
            JSONArray jsonClientes = (JSONArray) parser.parse(jsonArray);
            
            
            //JsonRespuesta.put("Estado", 1);
            //JsonRespuesta.put("Correcto", "Listado");
            JsonRespuesta.put("Clientes", jsonClientes);
            
            
            return Response.ok().entity(JsonRespuesta).build();
            
        } catch (Exception e) {
        }
        
        
        return Response.serverError().build();
    }
    
    
    
    
    
@GET
@Path("/{id}")
@Produces(MediaType.APPLICATION_JSON)
public Response getCliente(@PathParam("id") Long id) {
    cliente c = clienteRepo.find(id);
    if (c == null) {
        return Response.status(Response.Status.NOT_FOUND).build();
    }
    return Response.ok(c).build();
}

@PUT
@Path("/{id}")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public Response updateCliente(@PathParam("id") Long id, cliente updated) {
    cliente c = clienteRepo.find(id);
    if (c == null) {
        return Response.status(Response.Status.NOT_FOUND).build();
    }

    c.setNitCliente(updated.getNitCliente());
    c.setNombre(updated.getNombre());
    c.setDireccion(updated.getDireccion());
    c.setTelefono(updated.getTelefono());
    c.setEmail(updated.getEmail());
    c.setObservacion(updated.getObservacion());

    clienteRepo.edit(c);

    return Response.ok(Map.of("mensaje", "Cliente actualizado correctamente")).build();
}


}
