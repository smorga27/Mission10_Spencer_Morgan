using BowlingApi.Data;            // <- match the generated namespace exactly
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Controllers + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// EF Core (SQLite) – use appsettings connection string
builder.Services.AddDbContext<BowlingContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("BowlingDb")));

// CORS for React dev
const string ReactCorsPolicy = "ReactCors";
builder.Services.AddCors(options =>
{
    options.AddPolicy(ReactCorsPolicy, p =>
        p.WithOrigins("http://localhost:5173", "http://localhost:3000")
         .AllowAnyHeader()
         .AllowAnyMethod());
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

app.UseHttpsRedirection();
app.UseCors(ReactCorsPolicy);

app.MapControllers();

app.Run();