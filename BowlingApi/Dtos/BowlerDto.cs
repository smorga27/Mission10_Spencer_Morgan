namespace BowlingApi.Dtos;

public record BowlerDto(
    string FirstName,
    string? MiddleInitial,
    string LastName,
    string TeamName,
    string Address,
    string City,
    string State,
    string Zip,
    string PhoneNumber
);