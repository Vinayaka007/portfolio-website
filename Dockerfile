# Use a lightweight OpenJDK image
FROM eclipse-temurin:21-jdk-jammy

# Set the working directory inside the container
WORKDIR /app

# Copy the built Spring Boot JAR into the container
COPY target/*.jar app.jar

# Expose the port Spring Boot runs on
EXPOSE 8080

# Run the JAR with support for externalized config if needed
ENTRYPOINT ["java", "-jar", "app.jar"]
