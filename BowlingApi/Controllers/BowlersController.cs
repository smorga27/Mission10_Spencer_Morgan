using BowlingApi.Data;                    // match generated namespace
using BowlingApi.Dtos;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BowlingApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BowlersController : ControllerBase
{
    private readonly BowlingContext _ctx;

    public BowlersController(BowlingContext ctx) => _ctx = ctx;

    // GET /api/bowlers (defaults to Marlins & Sharks)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<BowlerDto>>> GetBowlers([FromQuery] string[] teams)
    {
        var allowedTeams = (teams is { Length: > 0 })
            ? teams
            : new[] { "Marlins", "Sharks" };

        var query =
            from b in _ctx.Bowlers.Include(b => b.Team)
            where b.Team != null && allowedTeams.Contains(b.Team.TeamName)
            orderby b.BowlerLastName, b.BowlerFirstName
            select new BowlerDto(
                FirstName: b.BowlerFirstName,
                MiddleInitial: b.BowlerMiddleInit,   // change if your property is named differently
                LastName: b.BowlerLastName,
                TeamName: b.Team!.TeamName,
                Address: b.BowlerAddress,
                City: b.BowlerCity,
                State: b.BowlerState,
                Zip: b.BowlerZip,
                PhoneNumber: b.BowlerPhoneNumber
            );

        return Ok(await query.ToListAsync());
    }
}