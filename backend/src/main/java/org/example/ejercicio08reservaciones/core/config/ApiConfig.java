package org.example.ejercicio08reservaciones.core.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ApiConfig {

        private static final String SECURITY_SCHEME_NAME = "basicAuth";

        @Bean
        public OpenAPI myOpenAPI() {
                return new OpenAPI()
                                .info(new Info()
                                                .title("API para la gestión de reservaciones")
                                                .version("1.0")
                                                .description("API REST para la gestión de Cuartos y Reservaciones. " +
                                                                "Incluye autenticación y autorización basada en roles (ADMIN y USER) mediante Spring Security. "
                                                                +
                                                                "Use el botón 'Authorize' con un usuario válido (por ejemplo admin/123456) para probar los endpoints protegidos.")
                                                .contact(new Contact()
                                                                .name("Wilfrido")
                                                                .email("willy2019031000merlin@gmail.com")
                                                                .url("https://willy2019031000merlin@gmail.com"))
                                                .license(new License()
                                                                .name("Apache 2.0")
                                                                .url("https://www.apache.org/licenses/LICENSE-2.0")))
                                .components(new Components()
                                                .addSecuritySchemes(SECURITY_SCHEME_NAME,
                                                                new SecurityScheme()
                                                                                .name(SECURITY_SCHEME_NAME)
                                                                                .type(SecurityScheme.Type.HTTP)
                                                                                .scheme("basic")
                                                                                .description("Autenticación HTTP Basic. Use las credenciales de un usuario registrado.")));
        }

}
